---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 09746b9aa8552a43515d7fddf3f2a3f90cfa5323aa3010f1f3419302328be5e5
title: Code Your Agent Using Its Agent Script File
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/genai/agentforce/guides/agentforce/agent-dx/agent-dx-nga-script.md
canonical_url: https://developer.salesforce.com/docs/ai/agentforce/guide/agent-dx-nga-script.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ae18f116a2a00ec715cbd39c8228f0ee911a1e171354de8bcc454b0cab22e79d
products:
  - Agentforce
---
# Code Your Agent Using Its Agent Script File

After you have the agent's authoring bundle in your DX project, either by generating it from scratch or retrieving it from your org, you customize the agent by coding its Agent Script file, which is the agent's blueprint. You can code the file directly in the VS Code editor, or use the Agentforce Vibes Extension to vibe code it. Vibe coding refers to using natural language prompts and letting Agentforce Vibes generate the actual code for you.

## Brief Overview of Agent Script

Agent Script is the language for building Agentforce agents. It combines the flexibility of natural language instructions with the reliability of programmatic expressions for handling business rules. Agent Script provides all the advantages of access to a large language model (LLM), while also giving you ways to add more deterministic behaviors to your agent. In Agent Script, you use expressions to define if-then-else conditions, transitions, and other logic; set, modify, and compare variables; and select subagents and actions. You can build predictable, context-aware agent workflows that don’t rely on interpretation by an LLM.

The Agent Script Language Server VS Code extension adds support for Agent Script, just like other Salesforce VS Code extensions provide language support for Apex, Lightning Web Components (LWC), and so on. As a result, when you open an Agent Script file in the VS Code editor, you see the colored syntax highlighting, visual cues (such as red squiggles) for syntax errors, internal validation, and so on. The Outline view in VS Code is also populated by a symbol tree based on the contents of the Agent Script file.

See [Agent Script](https://developer.salesforce.com/docs/ai/agentforce/agent-script/agent-script.md) for more information about the language itself.

Here's an example of a simple Agent Script file.

```agentscript
system:
    instructions: "You are a friendly and empathetic agent that helps customers with their questions."
    messages:
        error: "Sorry, something went wrong."
        welcome: "Hello! How are you feeling today?"

variables:
    isPremiumUser: mutable boolean = False
        description: "Indicates whether the user is a premium user."

config:
    agent_name: "HelloWorldBot"

access:
    default_agent_user: "hello@world.com"

language:
    default_locale: "en_US"

start_agent hello_world:
    description: "Respond to the user."
    reasoning:
        instructions: ->
            if @variables.isPremiumUser:
                | ask the user if they want to redeem their Premium points
            else:
                | ask the user if they want to upgrade to Premium service
```

## Let's Code

Enough with all these words, let's get coding already. Here's the high-level developer workflow:

1. In VS Code, open the agent's Agent Script file in the editor.

   Agent Script files are located in the `aiAuthoringBundles/<bundle-API-name>` directory of your DX project's package directory. For example, if your authoring bundle's API name is `Local_Info_Agent` and you use the default package directory, open `force-app/main/default/aiAuthoringBundles/Local_Info_Agent/Local_Info_Agent.agent`.

1. Code the script file using the Agent Script language. See [Agent Script Tips](#agent-script-tips) for some information to get you started.
1. If you want to vibe code:
   1. Open the Agentforce Vibes panel by clicking **Agentforce Vibes** (![Agentforce Vibes icon.](https://developer.salesforce.com/media/dx-vibecodey_icon.png '{"class": "image-icon-sm"}') icon) in the Activity Bar.
   1. At the bottom of the panel, click **Manage Agentforce Rules, Workflows, Hooks & Skills** (⚖️ icon) and then the **Skills** tab.
   1. Ensure that these three skills are enabled: `developing-agentforce`, `testing-agentforce`, and `observing-agentforce`.
      **warning:** Enabling and using the Agentforce Vibes skills for Agent Script can rapidly increase your token consumption.
   1. Enter a prompt in the Agentforce Vibes chat box, such as _Review all the agent instructions and improve them for focus and conciseness_. See [Vibe Coding Information and Sample Prompts](https://developer.salesforce.com/docs/ai/agentforce/guide/agent-dx-nga-script.md#vibe-coding-information-and-sample-prompts) for more sample prompts and information about these Agentforce skills.
1. Periodically [validate the Agent Script file](#validate-the-agent-script-file) to ensure that it compiles.
1. Periodically [preview the agent from its Agent Script file](https://developer.salesforce.com/docs/ai/agentforce/guide/agent-dx-nga-preview.md) to see how it's working.

This screenshot shows VS Code ready to code an Agent Script file called `Local_Info_Agent.agent`; the highlighted parts are described after the screenshot. The custom layout of the VS Code panels is similar to how the Agentforce Builder UI in your org looks.

![VS Code showing open DX project on the left, an open Agent Script file in the middle editor, and Agentforce Vibes on the right with a vibe coding prompt ready to go.](https://developer.salesforce.com/media/dx-nga-vibe-coding-3.png '{"class": "image-full"}')

- `(1)` shows the `agentforcedx` DX project open in the VS Code's file explorer.
- `(2)` shows the location of the `Local_Info_Agent` authoring bundle in the DX project package directory. The authoring bundle includes the `Local_Info_Agent.agent` Agent Script file.
- `(3)` shows that the Outline view displays a symbol tree of the Agent Script file, with blocks such as `system`, `config`, `variables`, `subagent`, and so on.
- `(4)` shows the open `Local_Info_Agent.agent` Agent Script file, with colored syntax highlighting.
- `(5)` shows Agentforce Vibes.
- `(6)` shows a vibe coding prompt in the chat box, ready to be executed.
- `(7)` shows the icon to enable the Agentforce Vibes skills for working with Agent Script.

## Agent Script Tips

You should already have some basic information in your Agent Script file, either because you generated its authoring bundle from an agent spec YAML file or you retrieved an authoring bundle from your org. This section doesn't provide comprehensive information about how to code your script file, but it provides some tips to get you going. See the [Agent Script](https://developer.salesforce.com/docs/ai/agentforce/agent-script/agent-script.md) documentation for more information and examples.

- Learn about the characteristics of the Agent Script language itself, such as how to access resources, the language format and indentation, using expressions, and so on.
- Familiarize yourself with the blocks that make up an Agent Script file. For example, the `system` block contains general agent instructions, the `config` block contains basic agent configuration, and the `subagent` block contains all the information associated with subagents, such as instructions, logic, and actions.
- Add the username of the Salesforce user that runs the agent to the `default_user_agent` parameter of the `config` block. You can create this user in your org using Setup or Agentforce Builder, or use the `org create agent-user` CLI command. See [Create the Default Agent User](https://developer.salesforce.com/docs/ai/agentforce/guide/agent-dx-set-up-env.md#create-the-default-agent-user).
- Start with basic agent design, such as defining the required subagents and the associated actions.

  Don't worry if you haven't yet created the Apex classes, flows, and prompt templates that implement the actions. Simply reference them in your script file for now, as if they actually exist. When you later preview this agent, you can use simulated mode to mock the actions. If you do have existing Apex classes and flows that you want to use to implement actions, then go ahead and use them in the Agent Script file.

- Determine when you want to allow the LLM to make its own reasoning decision and when you want the agent to execute deterministically.
- Design the flow of control, such as what happens when the user makes its first request to the agent, what additional subagents might be required, and how to transition between subagents.
- Check out [this collection of easy-to-digest Agent Script examples](https://github.com/trailheadapps/agent-script-recipes). Each recipe demonstrates how to build a specific agent behavior in the fewest lines of script possible while following best practices. From `Hello World` interactions to sophisticated agent transitions, there's a recipe for that!

## Vibe Coding Information and Sample Prompts

Agentforce Vibes, and other AI assistants such as Claude Code, use skills to help you vibe code your Agent Script file. Skills are modular instruction sets that extend Agentforce Vibes' capabilities for specific tasks. Each skill packages detailed guidance, workflows, and optional resources that Agentforce Vibes loads only when relevant to your request. Skills load on-demand so they don't consume context when you work on unrelated tasks.

The Salesforce skills are publicly available in the [sf-skills](https://github.com/forcedotcom/sf-skills/tree/main/skills) GitHub repo. Skills for the agentic development lifecycle contain the word `agentforce`. These skills help you build, modify, debug and deploy Agentforce agents using Agent Script. They also provide comprehensive testing capabilities, including automated utterance derivation from agent subagents, preview-based smoke testing, trace analysis, and an iterative fix loop for identified issues.

Here are some prompts to get you started if you decide to use Agentforce Vibes to vibe code your Agent Script file.

- _Change the display name to Local Info Agent._
- _Add a new subagent for updating the customer information if it's changed. Use an existing flow for the action, if you find one that's suitable. Otherwise, create a new flow._
- _Add an action to the identify_customer subagent for identifying a customer based on their cell phone._
- _Review all the agent instructions and improve them for focus and conciseness._

## Validate the Agent Script File

Validating the Agent Script file ensures that it compiles successfully so that you can publish it to your org, and eventually activate it so your users can start using it.

**tip:** Because an _agent_ is defined by its _authoring bundle_, this documentation and the Agentforce DX tools use the two terms interchangeably.

For example, the CLI command discussed in this topic uses the term _authoring bundle_, such as `agent validate authoring-bundle`. However, the equivalent VS Code command uses the term _agent_, such as **AFDX: Validate This Agent**.

### Use VS Code to Validate

1. In VS Code, open the agent's Agent Script file, which is located in the `aiAuthoringBundles/<API-name>` directory of your package directory. For example, if your agent's API name is `Local_Info_Agent` and you use the default package directory in your DX project, open `force-app/main/default/aiAuthoringBundles/Local_Info_Agent/Local_Info_Agent.agent`.
1. Right-click the file in the editor and choose **AFDX: Validate This Agent**. You can also right-click from the script file in the explorer panel or choose the command from the Command Palette.
1. A progress bar in the lower right corner notifies you of the status of the validation.

   If the validation fails, see the **Problems** tab for the list of syntax errors, a brief description of the error, and the location in the Agent Script file where the error occurred. This simple example shows that there's a typo for the description of the `start_agent` block.

   ![VS Code showing Agent SCript file with a type and the validation errors in the Problems tab.](https://developer.salesforce.com/media/dx-script-validation-2.png '{"class": "image-full"}')

   Fix the errors and then retry the validation.

### Use a CLI Command to Validate

1. From VS Code's integrated terminal, run this command from your DX project:

   ```bash
   sf agent validate authoring-bundle
   ```

   The command searches the DX project for authoring bundles and provides a list of their API names that you can choose from. You can also specify the Agent Script file you want to validate by passing its API name to the `--api-name` flag.

1. The command output displays whether the validation failed or succeeded.

   If the validation fails, the output displays the list of syntax errors, a brief description of the error, and the location in the Agent Script file where the error occurred. Fix the errors and then retry the validation.

For more details on the `validate` command, see [`agent validate authoring-bundle`](https://developer.salesforce.com/docs/platform/salesforce-cli-reference/guide/cli_reference_agent_validate_authoring-bundle.html) in the Salesforce CLI Command Reference.

## Next Steps

- [Preview and Debug an Agent](https://developer.salesforce.com/docs/ai/agentforce/guide/agent-dx-nga-preview.md)
- [Publish an Agent](https://developer.salesforce.com/docs/ai/agentforce/guide/agent-dx-nga-publish.md)

## See Also

- [Get Started with Agent Script](https://developer.salesforce.com/docs/ai/agentforce/agent-script/agent-script.md)
- [Agent Script Recipes](https://github.com/trailheadapps/agent-script-recipes)
  - [Agent Script Recipes Documentation](https://developer.salesforce.com/sample-apps/agent-script-recipes)
- [Agentforce Vibes Extension](https://developer.salesforce.com/docs/platform/einstein-for-devs/guide/einstein-overview.html)
  - [Skills](https://developer.salesforce.com/docs/platform/einstein-for-devs/guide/skills.html)
