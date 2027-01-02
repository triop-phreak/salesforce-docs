---
product: Anypoint Code Builder
---

# Viewing Conversation History

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

MuleSoft Vibes allows you to return to tasks you have previously started and continue working from
where you left off.

To open a recently started task:

1.  In the MuleSoft Vibes panel, locate the **Recent Tasks** section.

2.  Select the task you want to reopen.

If the task is not listed under Recent Tasks:

1.  Click **View All History**.

2.  Use the search bar to find a specific task, or browse your full history list.

You can sort tasks by:

- **Newest**

- **Oldest**

- **Most Tokens**

- Other available criteria

You can also filter tasks by:

- **Workspace**

- **Favorites**

To favorite a task, click the **Star** icon next to the task entry.

## Delete History

You can remove past tasks in two ways:

- **Delete specific tasks** – Deletes the specific tasks you select.

- **Delete all history** – Clears all tasks.

## Reduce Token Usage with Chat History Summaries

MuleSoft Vibes automatically summarizes conversation history to reduce total token consumption while
preserving relevant context.

As tasks grow in complexity, conversation history becomes larger. Instead of sending the full
history with each interaction, Vibes compacts previous messages into summaries. This maintains
performance and reduces tokens usage.

Chat history summaries:

- Preserve the intent and key decisions from earlier steps

- Reduce redundant context sent to the model

- Keep interactions fast and efficient

MuleSoft Vibes manages this process automatically and shows you when it compacts the conversation.
MuleSoft Vibes compacts earlier messages into a summary to reduce token usage.

Even with automatic summarization, a conversation with a clear, bounded scope gives Vibes more
useful context than one long thread covering unrelated work. If your work spans several distinct
tasks, such as scaffolding a project, configuring connectors, and writing DataWeave transformations,
start a new conversation for each one instead of continuing the same thread, so Vibes doesn’t keep
the full context for changes unrelated to the current task.
