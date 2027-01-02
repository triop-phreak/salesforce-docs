---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 23db6c3078d058e790b8a3d5bdcb6265c3ee6aaf4e236bfac72953f64d33c945
title: Author an Agent with Agentforce DX
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/genai/agentforce/guides/agentforce/agent-dx/agent-dx-nga-author-agent.md
canonical_url: https://developer.salesforce.com/docs/ai/agentforce/guide/agent-dx-nga-author-agent.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7120ad49a0c163070b84c1dde75f2255548907cc6be4c1d7c5c7744bbd35b0a2
products:
  - Agentforce
---
# Author an Agent with Agentforce DX

Authoring an agent refers to generating and coding its Agent Script file and then publishing it to your development org. You then test the agent in different environments to make sure that it works as you expect. Eventually you deploy it to your production org and activate it so that your customers can use it.

But what's Agent Script, you ask? It's the foundation of the next generation of Agentforce agents. Agent Script is a language that combines the flexibility of using natural language to vibe code, with the reliability of programmatic expressions for handling business rules. Agent Script gives you all the advantages of access to a large language model (LLM), while also providing ways to add more deterministic behaviors to your agent.

As with most things Salesforce, an agent's Agent Script file is part of a metadata component called `AiAuthoringBundle`, or simply _authoring bundle_. You can generate the authoring bundle from scratch in your Salesforce DX project. Or you can first create an agent in your org using Agentforce Builder and then retrieve the authoring bundle to your DX project. Inside the authoring bundle is a file with extension `.agent`, which is the Agent Script file that fully describes the agent and serves as its blueprint. This topic describes both workflows, with links to other topics that contain details about each step.

**tip:** Have you set up your environment, in particular [created a Salesforce DX project](https://developer.salesforce.com/docs/ai/agentforce/guide/agent-dx-set-up-env.md#create-a-salesforce-dx-project) and [authorized your development org](https://developer.salesforce.com/docs/ai/agentforce/guide/agent-dx-set-up-env.md#authorize-your-sandbox-or-developer-edition-org), as required for authoring an agent? See [Set Up Your Development Environment](https://developer.salesforce.com/docs/ai/agentforce/guide/agent-dx-set-up-env.md) for more setup topics.

## Workflow for Authoring a New Agent

This graphic shows the high-level workflow for authoring a new agent from scratch in your Salesforce DX project, and then publishing it to your org.

![Graphic showing workflow for authoring a new agent.](https://developer.salesforce.com/media/dx-nga-create-workflow.png '{"class": "image-md"}')

Here's more information about each workflow step.

1. Optionally create an agent spec YAML file by running the `agent generate agent-spec` CLI command in your Salesforce DX project. The agent spec is a simple YAML file that captures the basic essence of what an agent can do.

   While this step is optional, we recommend that you do it. When you later generate the authoring bundle that contains the Agent Script file, it is more customized for your specific agent.

   See [Generate an Agent Spec File](https://developer.salesforce.com/docs/ai/agentforce/guide/agent-dx-generate-agent-spec.md).

1. Generate an authoring bundle based on the agent spec file. If you skip using an agent spec file, then the generated bundle contains a boilerplate Agent Script file. You can use VS Code or the `agent generate authoring-bundle` CLI command to generate the authoring bundle.

   See [Generate an Authoring Bundle](https://developer.salesforce.com/docs/ai/agentforce/guide/agent-dx-nga-authbundle.md).

   **note:** You can also immediately [create an agent](https://developer.salesforce.com/docs/ai/agentforce/guide/agent-dx-create-agent.md) without using Agent Script as its blueprint; this step is marked with **(A)** in the workflow graphic. However, we recommend that you don't follow that path, because Agent script-based agents are more flexible and easier to modify and maintain. This is why the workflow graphic shows the step with a dotted line.

1. In VS Code, code the functionality of your agent by updating its Agent Script file, either directly in the editor or using Agentforce Vibes. Agentforce DX fully supports the Agent Script language with standard code editing features such as syntax highlighting, linting, and internal validation. As you code, validate the Agent Script file to ensure that it compiles.

   See [Code Your Agent Using Its Script File](https://developer.salesforce.com/docs/ai/agentforce/guide/agent-dx-nga-script.md).

1. As you code your Agent Script file, periodically preview how the resulting agent behaves and how it responds to your utterances. If you haven't yet implemented the agent actions, then the responses are simulated (mocked). This interactive testing helps you iterate over the development process. You can also use the Apex Replay Debugger while you preview.

   See [Preview and Debug an Agent](https://developer.salesforce.com/docs/ai/agentforce/guide/agent-dx-nga-preview.md).

1. After you're satisfied with how the agent works, publish the authoring bundle to your org. This step automatically creates the underlying agent metadata and syncs the metadata between your DX project and your org. The agent is then ready to test.

   See [Publish an Agent](https://developer.salesforce.com/docs/ai/agentforce/guide/agent-dx-nga-publish.md).

## Workflow For Retrieving and Modifying an Existing Agent

This graphic shows the high-level workflow if you first create an agent in your org using Agentforce Builder, and then want to continue developing it in your Salesforce DX project.

![Graphic showing workflow for authoring an existing agent.](https://developer.salesforce.com/media/dx-nga-retrieve-workflow.png '{"class": "image-sm"}')

Here's more information about each workflow step.

1. Create your agent in Agentforce Builder. Be sure that you use the [new builder that creates an Agent Script file](https://help.salesforce.com/s/articleView?id=ai.agent_builder_intro.htm&type=5) for the agent, and not the Legacy Agentforce Builder.

   See [Create an Agent](https://help.salesforce.com/s/articleView?id=ai.agent_setup_create.htm&type=5).

1. Using the VS Code integrated terminal, retrieve all authoring bundles to your Salesforce DX project by running this CLI command from your DX project:

   ```bash
   sf project retrieve start --metadata AiAuthoringBundle --metadata Agent --target-org <org-username-or-alias>
   ```

   The authoring bundles are retrieved to the `aiAuthoringbundles` directory in your DX project package directory. If you know the API name of a specific authoring bundle, you can retrieve it and all its version by specifying `--metadata "AiAuthoringBundle:Local_Info_Agent*"`.

   See [Agentforce Metadata Types](https://developer.salesforce.com/docs/ai/agentforce/references/agents-metadata-tooling/agents-metadatav67.html) and [Synchronize Your Development Org with Your DX Project](https://developer.salesforce.com/docs/ai/agentforce/guide/agent-dx-synch.md).

1. In VS Code, code the functionality of your agent by updating its Agent Script file, either directly in the editor or using Agentforce Vibes. Agentforce DX fully supports the Agent Script language with standard code editing features such as syntax highlighting, linting, and internal validation. As you code, validate the Agent Script file to ensure that it compiles.

   See [Code Your Agent Using Its Script File](https://developer.salesforce.com/docs/ai/agentforce/guide/agent-dx-nga-script.md).

1. As you code your Agent Script file, periodically preview how the resulting agent behaves and how it responds to your utterances. If you haven't yet implemented the agent actions, then the responses are simulated (mocked). This interactive testing helps you iterate over the development process. You can also use the Apex Replay Debugger while you preview.

   See [Preview and Debug an Agent](https://developer.salesforce.com/docs/ai/agentforce/guide/agent-dx-nga-preview.md).

1. After you're satisfied with how the agent works, publish the authoring bundle to your org. This step automatically creates the underlying agent metadata and syncs the metadata between your DX project and your org. The agent is then ready to test.

   See [Publish an Agent](https://developer.salesforce.com/docs/ai/agentforce/guide/agent-dx-nga-publish.md).

## See Also

- [_Salesforce Help_: Design and Implement Agents](https://help.salesforce.com/s/articleView?id=ai.copilot_intro.htm&type=5)
- [_Salesforce Help_: Build Enterprise-Ready Agents with Agentforce Builder](https://help.salesforce.com/s/articleView?id=ai.agent_builder_intro.htm&type=5)
- [_Trailhead_: Agentforce Basics](https://trailhead.salesforce.com/content/learn/modules/einstein-copilot-basics)
