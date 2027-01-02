---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 141cf1215a25ef12d87f540ea53c0edac5a47ea4cda23fa3b59f268111af0978
title: Get Started with Agent Script
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/genai/agentforce/guides/agentforce/agent-script/agent-script.md
canonical_url: https://developer.salesforce.com/docs/ai/agentforce/guide/agent-script.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a630110fa9b8ebd74e8a100521be56c943a93e4d7bd899246dc9e7cde931c63c
products:
  - Agentforce
---
# Get Started with Agent Script

Get to know the language for building agents in Agentforce Builder. Use Agent Script to build predictable, context-aware agent workflows that don't rely solely on interpretation by an LLM.

**note:** Beginning in April 2026, agent **topics** are now called **subagents**. There are no changes to functionality. During this transition, you may see a mix of the new and previous terms in our documentation

To get hands-on with Agent Script, [Create an Agent](https://help.salesforce.com/s/articleView?id=ai.agent_setup_create.htm&type=5), then select **Script** from the mode picker. Or, author an agent with [Agentforce DX](https://developer.salesforce.com/docs/ai/agentforce/agent-dx/agent-dx-nga-author-agent.md).

![Agent Script UI](https://developer.salesforce.com/media/agent-script/agent-script-view4.png)

## What's Agent Script?

Agent Script is the language for building agents in Agentforce Builder. Script combines the flexibility of natural language instructions for handling conversational tasks with the reliability of programmatic expressions for handling business rules. In script, you use expressions to define if/else conditions, transitions, and other logic; set, modify, and compare variables; and select subagents and actions. You can build predictable, context-aware agent workflows that don’t rely solely on interpretation by an LLM. For example, you can use script to control when your agent transitions from one subagent to another or when actions are run in a particular sequence (sometimes called action chaining).

Agentforce Builder gives you several ways to write Agent Script.

- You can chat with Agentforce and explain what you want your agent to be able to do (for example, "If the order total is over \$100, then offer free shipping."). Agentforce converts your request into subagents, actions, instructions, and other expressions.
- In Canvas view, Agent Script is summarized into easily understandable blocks, which you can expand to view the underlying script. You can edit your agent with the help of quick action shortcuts. Type `/` to add expressions for common patterns (for example, if/else conditionals) and `@` to add resources (subagents, actions, and variables).
- Advanced users can switch to Script view to write and edit script directly, with developer-friendly aids like syntax highlighting, autocompletion, and validation.

Developers can also use Agentforce DX to generate or retrieve a script file into their local Salesforce DX project and then work with it in Visual Studio Code. The Agentforce DX VS Code Extension fully supports the Agent Script language with standard code editing features. See [Agentforce DX](https://developer.salesforce.com/docs/ai/agentforce/agent-dx/agent-dx.md) for more details.

## What Can You Do with Agent Script?

Agent Script preserves the conversational skills and complex reasoning ability derived from natural language prompts, and it adds the determinism of programmatic instructions. For example, in Agent Script, you can define:

- Specific areas where an LLM is free to make reasoning decisions. See [Reasoning Instructions](https://developer.salesforce.com/docs/ai/agentforce/guide/reference/ascript-ref-instructions.md).
- Specific areas where the agent must execute deterministically. See [Reasoning Instructions](https://developer.salesforce.com/docs/ai/agentforce/guide/reference/ascript-ref-instructions.md).
- Variables to reliably store information about the agent's current state, rather than relying on LLM context memory. See [Variables](https://developer.salesforce.com/docs/ai/agentforce/guide/reference/ascript-ref-variables.md).
- Conditional expressions to determine the agent's execution path or LLM's utterances. For example, you can instruct the agent to speak differently to the customer based on the value of the `is_member` variable. Or you can deterministically specify which action to run based on the value of the `appointment_type` variable. See [Conditional Expressions](https://developer.salesforce.com/docs/ai/agentforce/guide/reference/ascript-ref-expressions.md).
- Conditions under which the agent transitions to a new subagent. You can deterministically transition to a new subagent. Or you can expose a subagent transition to the LLM as a tool, allowing the LLM to decide when and whether to switch subagents. See [Tools](https://developer.salesforce.com/docs/ai/agentforce/guide/reference/ascript-ref-tools.md) and [Utils](https://developer.salesforce.com/docs/ai/agentforce/guide/reference/ascript-ref-utils.md).

## Example Agent Script

Here’s a simple example of what Agent Script looks like.

```agentscript
system:
    instructions: "You are a friendly and empathetic agent that helps customers with their questions."
    messages:
        error: "Sorry, something went wrong."
        welcome: "Hello! How are you feeling today?"

config:
    agent_name: "HelloWorldBot"

access:
    default_agent_user: "agent_user1@mycompanyname.com"

language:
    default_locale: "en_US"
    additional_locales: ""

variables:
    isPremiumUser: mutable boolean = False
        description: "Indicates whether the user is a premium user."

start_agent hello_world:
    description: "Respond to the user."
    reasoning:
        instructions: ->
            if @variables.isPremiumUser:
                | ask the user if they want to redeem their Premium points
            else:
                | ask the user if they want to upgrade to Premium service
```

Among other compelling features, you can see in the above reasoning instructions that you can specify conditional logic (after the `->`) alongside LLM prompts (after the `|`). This combination gives you the advantages of predictable, deterministic logic, alongside the power of LLM reasoning.

## Agent Skills

Want to build Agent Script agents using an agent skill?

- [Salesforce Skills Library](https://github.com/forcedotcom/sf-skills) — A curated collection of Salesforce agent skills for building applications using any AI tool that supports skills.
- [Agentforce Development Skill](https://github.com/forcedotcom/sf-skills/tree/main/skills/agentforce-generate) — The specific skill (located within the Agentforce Vibes Library) designed for building, modifying, debugging, and deploying Agentforce agents using Agent Script.

## Next Steps

To learn how to build agents in Canvas view or by chatting with Agentforce, see [Build Enterprise-Ready Agents with the New Agentforce Builder](https://help.salesforce.com/s/articleView?id=ai.agent_builder_intro.htm) in Salesforce Help.

To learn more about Agent Script, review these topics.

- [Language Characteristics](https://developer.salesforce.com/docs/ai/agentforce/guide/ascript-lang.md)
- [Agent Script Blocks](https://developer.salesforce.com/docs/ai/agentforce/guide/ascript-blocks.md)
- [Flow of Control](https://developer.salesforce.com/docs/ai/agentforce/guide/ascript-flow.md)
- [Agent Script Patterns](https://developer.salesforce.com/docs/ai/agentforce/guide/patterns/ascript-patterns.md)
- [Agent Script Examples](https://developer.salesforce.com/docs/ai/agentforce/guide/ascript-examples.md)
- [Agent Script Reference](https://developer.salesforce.com/docs/ai/agentforce/guide/reference/ascript-reference.md)

## See Also

- [Manage Agent Script Agents](https://developer.salesforce.com/docs/ai/agentforce/guide/ascript-manage.md)
- _Trailhead_: [Programmatic Instructions in Agentforce](https://trailhead.salesforce.com/content/learn/modules/programmatic-instructions-in-agentforce)
- _Trailhead_: [Agent Script Basics](https://trailhead.salesforce.com/content/learn/modules/agent-script-basics)
