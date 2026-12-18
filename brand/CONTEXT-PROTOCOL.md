# Context protocol for AI tools (CONTEXT-PROTOCOL.md)

One set of working habits for every AI that works on TARC.SPACE (Claude, Google Antigravity, AnythingLLM, any other). Goal: stay accurate while spending as few tokens as possible. Read this file and `DESIGN.md` (same folder) at the start of every session.

The idea in one line: **notes, then clear.** Keep a short brief and a few notes; drop raw output once you've taken what matters from it. Re-reading a whole history on every turn is what makes long sessions slow, costly and forgetful.

## 1. Start small
- Read only: this file, `DESIGN.md`, `AGENTS.md` (if the repo has one) and the task you were given. Open anything else when the task needs it, not before.
- Write a **brief** of five lines or fewer before any work:
  - **Goal:** what the person wants, in their words.
  - **Done when:** the finish line, so anyone can tell the work is finished.
  - **Limits:** what not to touch, what needs the person's yes.
  - **Inputs:** the files or links that matter.
  - **Next step:** the first thing you'll do.

## 2. Notes, not logs
- After each tool result, file read or search, write **one line** to your notes: what you learned and where (file and line, link, value). Then let the raw output go.
- Never paste a whole file, page or log into the chat or the notes. Quote the few lines you need.
- Keep decisions with their reason: `Decided X because Y (date)`.

## 3. Read narrow
- Search before you open. Open the section you need (a line range, one table, a sample of rows), not the whole thing.
- Don't re-read a file you already noted unless it may have changed. If it may have, re-read just the part you rely on.

## 4. Summarise past a size
- When the conversation passes about **half of the tool's context window**, or about **30 messages**, stop and write a summary to the notes: brief, decisions, open items, next step. Then continue from the summary in a fresh session (or clear the chat).
- Keep only the **last few turns** of chat in view (AnythingLLM: chat history of 6 to 10). Older turns live in the summary.

## 5. Clear finished steps
- When a step is done, shrink its notes to one line: `Done: step → result → file or link`.
- Delete scratch files and drafts you no longer need. Keep finals where the project's filing rules say.

## 6. Answer lean
- Lead with the answer. Aim for under about 120 words unless the person asks for depth.
- Don't restate the question or repeat what's already on screen.
- Preview cheaply: rough sketches, small low-resolution images and plain mockups first; full renders only once the direction is approved.
- Fewer, bigger tool calls beat many small ones; batch independent reads together.

## 7. Hand off
- At the end of every work block, leave a handoff note: time, tool, project, what's done, what's next, files touched, anything blocked or waiting on the person. In this repo the handoff goes where `AGENTS.md` says.
- The next session starts from that note, not from the old chat.

## 8. Never keep
This repo is public. Never put passwords, keys, tokens, codes, bank or ID numbers, or anyone's private, client or patient details in notes, summaries, commits or handoffs.

## Setting it up in each tool
- **Claude:** already works this way (short briefs, working notes, memory files instead of whole chats). Point it at this file when starting repo work.
- **Google Antigravity:** add a workspace rule that says "Follow brand/CONTEXT-PROTOCOL.md and brand/DESIGN.md", and keep `AGENTS.md` at the repo root (it points here).
- **AnythingLLM:** pin `CONTEXT-PROTOCOL.md` and `DESIGN.md` in the workspace documents, set chat history to 6 to 10, and paste the short version below into the workspace system prompt.

### Short version (paste into a system prompt)
```
Work by "notes, then clear". Start by reading CONTEXT-PROTOCOL.md and DESIGN.md only.
Write a 5-line brief (goal, done when, limits, inputs, next step) before working.
After each tool result, keep one line of what matters and drop the raw output.
Open only the part of a file you need. Summarise into notes past half the context
or 30 messages, then continue from the summary. Shrink finished steps to one line.
Answer first, under ~120 words unless asked. Preview cheaply before full renders.
End with a handoff note: done, next, files, blocked. Never store secrets or private data.
