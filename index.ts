import "dotenv/config";
import express from "express";
import { query } from "@anthropic-ai/claude-agent-sdk";
import { options } from "./Agents/Main.agent";

const app = express();
app.use(express.json());
app.use(express.static("."));

app.post("/api/design", async (req, res) => {
  const { prompt } = req.body;

  if (!prompt || typeof prompt !== "string") {
    res.status(400).json({ error: "prompt is required" });
    return;
  }

  res.writeHead(200, {
    "Content-Type": "text/event-stream",
    "Cache-Control": "no-cache",
    Connection: "keep-alive",
  });

  const sendEvent = (event: string, data: unknown) => {
    res.write(`event: ${event}\ndata: ${JSON.stringify(data)}\n\n`);
  };

  try {
    for await (const message of query({ prompt, options })) {
      switch (message.type) {
        case "stream_event": {
          const event = message.event;
          if (event.type === "content_block_delta" && event.delta.type === "text_delta") {
            sendEvent("token", { text: event.delta.text });
          }
          break;
        }

        case "assistant": {
          for (const block of message.message.content) {
            if (block.type === "tool_use") {
              sendEvent("tool_use", {
                name: block.name,
                input: block.input,
                id: block.id,
              });
            }
          }
          break;
        }

        case "result": {
          if (message.subtype === "success") {
            sendEvent("result", {
              result: message.result,
              usage: message.usage,
              duration_ms: message.duration_ms,
            });
          } else {
            sendEvent("error", {
              subtype: message.subtype,
              errors: "errors" in message ? message.errors : [],
            });
          }
          break;
        }

        case "system": {
          if (message.subtype === "task_started") {
            sendEvent("task_started", {
              task_id: message.task_id,
              description: message.description,
            });
          }
          if (message.subtype === "task_progress") {
            sendEvent("task_progress", {
              task_id: message.task_id,
              description: message.description,
              subagent_type: message.subagent_type,
              summary: message.summary,
              usage: message.usage,
            });
          }
          if (message.subtype === "task_notification") {
            sendEvent("task_complete", {
              task_id: message.task_id,
              status: message.status,
              summary: message.summary,
            });
          }
          break;
        }
      }
    }
  } catch (err) {
    const errorMessage = err instanceof Error ? err.message : String(err);
    sendEvent("error", { error: errorMessage });
  }

  sendEvent("done", {});
  res.end();
});

const PORT = parseInt(process.env.PORT ?? "1357", 10);
app.listen(PORT, () => {
  const url = `http://localhost:${PORT}/index.html`;
  console.log(`\n  Zdesigner — ${url}\n`);
});
