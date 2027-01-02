---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d66c5f90f3f05a39212d65b32a5dec4aa6352b5f19af3db7d60b9ce0104bd8f9
title: Preview and Debug an Agent
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/genai/agentforce/guides/agentforce/agent-dx/agent-dx-nga-preview.md
canonical_url: https://developer.salesforce.com/docs/ai/agentforce/guide/agent-dx-nga-preview.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c7ea137e2b32877116f0be964f36e44428b629bca0183371956c2893424f8952
products:
  - Agentforce
---
# Preview and Debug an Agent

As you develop your agent, it's helpful to periodically converse with it to see how it responds to your statements, questions, and commands (_utterances_). These conversation previews serve as interactive tests to make sure that the agent is behaving as expected.

When you preview an agent conversation, you get the behind-the-scenes details of how your agent is working, so it’s easier to identify unexpected behavior and improve your agent. You can view interaction details for the current and past messages, which give you a high-level overview of your agent’s reasoning, accompanied by AI-generated explanations.

For example, you can check if the agent correctly uses a specific subagent when asked a question. And then check if it invokes the appropriate action associated with that subagent. You use natural language in these conversations, mimicking how your customers interact with the agent after you publish and activate it.

**warning:** Agent preview using either VS Code or a CLI command doesn't provide strict adherence to connection endpoint configuration. Agent preview also doesn't support escalation. To test escalation, first publish your agent and then test it using the desired connection endpoint, such as a Web Page, SMS, and so on.

## Types of Agent Previews

You can interactively preview an agent while coding its Agent Script file in your local DX project, or you can preview an activated published agent that's in your org. You also have two tools to choose from when previewing: the **Agent Tracer** tab in VS Code's Agentforce DX panel or the `agent preview` CLI command.

When previewing an agent from its Agent Script file, you can use these two modes:

- **Simulated mode** - Uses only the Agent Script file to converse, and it simulates (or mocks) all the actions so there’s no risk to the data in your org. This mode is useful if the Apex classes, flows, or prompt templates that implement the actions aren't yet available. The LLM uses the information that you've added about the subagents in the Agent Script file to simulate what the action does or how it responds.
- **Live mode** - Uses the actual Apex classes, flows, prompt templates, and users in your development org to get the most accurate view of your agent’s performance. Because this is a live preview, if you've changed the Apex classes, flows, or prompt templates in your local DX project, then you must deploy them to your development org for the live preview to use them. Otherwise, the live preview uses what it finds in the org. You must also set the `default_agent_user` property in the Agent Script file to an actual user in your org. You can use the Apex Replay Debugger to debug your Apex classes when using live mode.

When you preview an activated published agent, you always use actual Apex classes, flows, prompt templates, and so on.

The preview functionality described so far is interactive: you, the human, having a conversation with your agent. Agentforce DX also provides a set of `agent preview` CLI commands for previewing an agent programmatically, which other agents can use to preview your agent. Crazy times.

## Trace Messages

As you converse in VS Code, you can simultaneously inspect the exact JSON messages that are sent back and forth between the preview and the org. This information helps you understand exactly how your agent processes each conversation. The messages provide a detailed, step-by-step view of the agent's decision-making process, including:

- How the agent interprets user utterances.
- Which actions the agent selects and why.
- API calls and data transformations.
- Response generation and output formatting.

Use this tracer functionality to troubleshoot unexpected behavior, optimize agent performance, and gain insights into your agent's reasoning.

You can also download the response and tracer JSON files after a preview session ends.

## Use VS Code to Preview an Agent Interactively

Use the integrated Agent Preview pane in VS code to have an interactive conversation preview with your agent.

1. In VS Code, in the Activity bar, open the Agentforce DX panel by clicking the **Agentforce DX** icon (![Agentforce DX icon.](https://developer.salesforce.com/media/dx-agentforce-dx-icon-1.png '{"class": "image-icon-sm"}')) in the Activity Bar.
1. From the **Select agent...** drop-down list, select the agent you want to preview.

   The list of agents is split into two sections:

   - Agents that have a local Agent Script file inside of an authoring bundle (`Agent Script`)
   - Agents that are published in the org (`Published`).

1. If you're previewing a published agent, click **Start Live Test**. VS Code loads the agent and activates the chat window at the bottom of the panel.

   If you're previewing an Agent Script agent, in the drop-down, select whether you want to run a **Simulation** or **Live Test**. After you pick one, the blue button changes in response, so you then click either **Start Simulation** or **Start Live Test** to actually start the preview.

   ![VS Code showing preview panel with Agentforce DX icon, simulated vs live mode drop-down, and chat window.](https://developer.salesforce.com/media/dx-preview-nga-2.png '{"class": "image-sm"}')

   If you have an Agent Script file open in the editor, you can also right-click it and select **AFDX: Preview this Agent** to go directly to the correct preview pane.

   VS Code validates and compiles the Agent Script file, then activates the chat window at the bottom of the panel.

1. In the chat window, start chatting with your agent by entering a statement, question, or command. The agent responds, using the Agent Script file as its blueprint for what to say or do.

1. If you're using live mode (with either Agent Script or published agents), you can also use the Apex Reply Debugger to debug issues with Apex classes. Enable Debug Mode by clicking **Start Debug Mode**.

   ![VS Code showing Start Debug Mode icon highlighted.](https://developer.salesforce.com/media/dx-preview-nga-debug.png '{"class": "image-sm"}')

   To invoke the Apex Reply Debugger, set a breakpoint in the Apex class you want to debug. Then start chatting again. As soon as an agent action invokes that Apex class, the Apex Replay Debugger automatically starts, and you can debug as usual. See [Apex Replay Debugger](https://developer.salesforce.com/docs/platform/sfvscode-extensions/guide/replay-debugger.html) for details.

1. If you're previewing an agent using its Agent Script file, select the **Agent Tracer** tab to see the actual JSON messages that were sent back and forth between VS Code and your org during your chat session.

   The panel lists all the recent messages. Click the **Open JSON** icon to the right of a particular message to see the full JSON trace file for that message. Open the message to see basic info, such as its session ID, plan ID, and timestamp, and then a clickable list of all the subsections of the JSON response, such as `Session Initialize`, `Variable Update`, or `Reasoning`.

1. Click the **Save Chat History** icon at the top of the Agentforce DX panel to download the response and trace files.

If you edit the Agent Script file during preview, you must validate the file and then compile and restart the simulated or live preview to test the changes.

## Use a CLI Command to Preview an Agent Interactively

Start an interactive preview conversation with your agent with the `agent preview` Salesforce CLI command.

1. In VS Code's integrated terminal or a separate terminal or command prompt, run the `agent preview` CLI command.

   ```bash
   sf agent preview
   ```

   The command displays a list of agents, use the arrow keys to select the one you want to preview. The list shows whether the agent has a local Agent Script file (`Agent Script`) or whether it's a published agent (`Published`).

   By default, the preview runs in simulated (mocked) mode if you're previewing using the Agent Script file. To preview the agent in live mode, specify the `--use-live-actions` flag. You can also specify a directory in which to save the response and transcript files with the `--output-dir` flag. Specify the `--apex-debug` flag to optionally generate Apex debug log files in the output directory. For example:

   ```bash
   sf agent preview --output-dir "./transcripts" --apex-debug --use-live-actions
   ```

   You can optionally use the `--authoring-bundle` flag if you know the API name of the authoring bundle that contains the Agent Script file.

1. At the `Start typing...` prompt, enter a statement, question, or command, then press Return. Your utterance displays on the right along with a timestamp. The agent then responds on the left.

   It takes a few moments for the CLI command to start the session. You can start typing when you see **New session started** and a session ID.

1. To exit the conversation, press ESC or Control+C. Before exiting, the command asks if you want to save the response and transcript files, and where to save them.

If you specified the `--apex-debug` flag, and a conversation message executes Apex code, then an Apex debug log file is written in the specified output directory. See [Debug Apex Code](https://developer.salesforce.com/docs/platform/sfvscode-extensions/guide/apex-debugging.html) in the _Salesforce Extensions for Visual Studio Code_ guide for information about using these debug log files with the Apex Replay Debugger.

## Use CLI Commands to Preview an Agent Programmatically

The previous sections show how to _interactively_ preview an agent, either in VS Code or with a CLI command. But let's say you're vibe coding away, and you want the vibe-coding agent to be able to preview your agent. In this case, the vibe-coding agent needs a _programmatic_ way to preview your agent. So it can use the four `agent preview <command>` commands to start a preview session, send a message, list the sessions, and end a session.

While agents typically use these CLI commands, you can use them if you want! Let's see how they work.

These commands require that you specify the agent you want to preview programmatically with flags. You have the usual two options:

- To preview an agent using its Agent Script file, specify the associated authoring bundle's API name with the `--authoring-bundle` flag. The API name of an authoring bundle is the same as its directory name under the "aiAuthoringBundles" metadata directory in your DX project's package directory.
- To preview an activated published agent, specify its API name with the `--api-name` flag. The API name of a published agent is the same as its directory name under the "Bots" metadata directory in your DX project's package directory.

Use the `--target-org` flag to specify the username or alias of your development org; the flag isn't required if you set it as your default org.

1. In VS Code's integrated terminal or a separate terminal or command prompt, run the `agent preview start` CLI command to start a programmatic agent preview session. Use either `--authoring-bundle` or `--api-name` to identify the agent you want to preview.

   ```bash
   sf agent preview start --authoring-bundle My_Local_Agent
   ```

   The command displays the session ID of the new preview session. If you're previewing using a local Agent Script file, then the agent responses are simulated (mocked). To use real Apex classes, flows, and so on in the org, specify the `--use-live-actions` flag.

2. Send a message (utterance) to the agent using the `agent preview send` command. Use the `--utterance` flag to send the message, wrapped in double quotes. Use the `--session-id` flag to specify the session ID, although it's not required if the agent has only one active session. You must also specify either `--authoring-bundle` or `--api-name`.

   ```bash
   sf agent preview send --authoring-bundle My_Local_Agent --utterance "What can you do for me?" --session-id 37fakeid-d687-464d-b5c9-19e02e1fce
   ```

   The command displays the agent's response.

3. Run the command `agent preview sessions` to view all the known session IDs. The table displays the associated API name.

   ```bash
   sf agent preview sessions
   ```

4. End the session by running the `agent preview end` command.

   ```bash
   sf agent preview end --authoring-bundle My_Local_Agent --session-id 37fakeid-d687-464d-b5c9-19e02e1fce
   ```

   The command displays the local directory where the session trace files are stored.

For more details on the `agent preview` commands, see [`agent preview`](https://developer.salesforce.com/docs/platform/salesforce-cli-reference/guide/cli_reference_agent_preview.html) in the Salesforce CLI Command Reference.

## Examine the Session Trace Files

When using the `agent preview` CLI commands or Agent Tracer panel in VS Code, you can opt to save a record of the conversation. If you opt in, the command creates a directory, using the session ID as the name, in the specified output directory. It then creates these files.

- `transcript.json`: A record of the conversation between you and the agent. The conversation messages have properties that provide the `timestamp` and `sessionID`, the agent's API name (`agentID`), the `role` (either `user` or `agent`), and the message content in the `text` property.

- `traces/<sessionID>.json`: The full list of API messages from the agent in response to your utterances. Each message contains many additional details, such as the type of response, the intent and invoked subagent, the execution plan, the sent tools, the actual messages, and much more.

  The Agentforce DX preview functionality uses the Agent API internally. For more details about the API responses, see the [documentation](https://developer.salesforce.com/docs/ai/agentforce/agent-api/agent-api.md) and [reference](https://developer.salesforce.com/docs/ai/agentforce/references/agent-api?meta=Summary).

To use CLI commands to work with the trace files, see [Salesforce CLI agent trace Command Reference](https://developer.salesforce.com/docs/ai/agentforce/guide/agent-dx-trace-reference.md).

## Next Step

- [Publish an Agent](https://developer.salesforce.com/docs/ai/agentforce/guide/agent-dx-nga-publish.md)
