---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5c4ef76f0f2b8ed168275a3e1893b7d20e50ece152f38f1814506888ae47cca7
title: Build Agents with Agentforce DX
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/genai/agentforce/guides/agentforce/agent-dx/agent-dx.md
canonical_url: https://developer.salesforce.com/docs/ai/agentforce/guide/agent-dx.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6ac18e52b59b2bc64ef54f3177daeba3e4b8510f4fbf03ade5fc0decdc4316d5
products:
  - Agentforce
---
# Build Agents with Agentforce DX

[Salesforce DX](https://developer.salesforce.com/docs/atlas.en-us.sfdx_dev.meta/sfdx_dev/sfdx_dev_intro.htm) is a set of tools for building, testing, and shipping apps on the Salesforce Platform. The tools include Salesforce CLI, VS Code extensions, Agentforce Vibes IDE, DevOps Center, and developer environments like scratch orgs and sandboxes. **Agentforce DX extends these tools to work with agents.**

The [Agentforce Builder UI](https://help.salesforce.com/s/articleView?id=ai.agent_builder_intro.htm&type=5) and [Testing Center](https://help.salesforce.com/s/articleView?id=ai.agent_parent_test.htm&type=5) let you create and test agents with clicks, not code. But a modern DevOps process requires storing agent source code in a version control system (VCS) so it becomes the source of truth for your production org. Agentforce DX makes that possible.

Agents are metadata, just like any other Salesforce customization. (For metadata types and structure, see [Agentforce Metadata Types](https://developer.salesforce.com/docs/ai/agentforce/references/agents-metadata-tooling/agents-metadata.html).) Agentforce DX provides CLI commands and a VS Code extension to create, preview, and test agents outside Agentforce Studio, and to move agent metadata between your DX project and your scratch orgs, sandboxes, and production orgs.

This guide shows you how to set up a Salesforce DX project and how to use Salesforce CLI and VS Code to author, preview, and test agents. While this guide doesn't go into the details of coding an Apex class or creating a flow, we point you in the right direction, when necessary.

## Build Agents with Both Pro-Code and Low-Code Tools

When you build an agent, you can switch between low-code tools, such as the Agentforce Builder or Flow Builder UIs in your org, and pro-code tools, such as VS Code and Salesforce CLI on your local computer. Using both types of tools gives you flexibility in the iterative process of building an agent. The main thing is to keep your Salesforce DX project in sync with your org.

### Example Workflow

Here's a high-level example of how you can go back and forth between low- and pro-code tools as you iteratively build your agent. These steps don't get into the details of execution. They're intended to show that you have lots of options when developing agents.

1. Author an agent from scratch in your local DX project by first generating its authoring bundle, which contains the agent's blueprint (Agent Script file). Then code this script file to define what your agent does. You can use either VS Code or CLI commands to generate and validate the authoring bundle. Then preview the resulting agent, in either simulated or live mode.
1. Publish the authoring bundle to your org by using VS Code or a CLI command, and then open the agent in the Agentforce Builder UI. You can continue coding the Agent Script file in your org's UI, commit a new version, preview it, and so on.
1. Retrieve any metadata changes you made in the org back to your DX project.
1. Use VS Code (with the Agentforce Vibes Extension) to create an Apex class that implements a new custom action for one of your subagents. The Apex code is in your local Salesforce DX project. Update the agent's Agent Script file to use this Apex class.
1. Deploy the local updates that you made while coding the new Apex class back up to your org.
1. Using VS Code or a CLI command, preview your agent to see if it's using this Apex class as you expect. Alternatively, preview the agent in the Agentforce Builder UI.
1. Periodically check the new and updated metadata into your VCS, such as GitHub. Remember: Your VCS is the source of truth, so be sure that you keep it updated.
1. Use Flow Builder in your org to create an autolaunched flow. Then code the agent's Agent Script file in Agentforce Builder UI to use the new flow.
1. Retrieve the new metadata back to your DX project, and check updated files into your VCS.

After you're ready to test your agent, you again have pro-code and low-code options. You can use [VS Code and CLI commands](https://developer.salesforce.com/docs/ai/agentforce/guide/agent-dx-test.md), your org's [Agentforce Testing Center UI](https://help.salesforce.com/s/articleView?id=ai.agent_testing_center.htm), or [testing APIs](https://developer.salesforce.com/docs/ai/agentforce/testing-api/testing-api.md).

## Give Us Your Feedback

Give us your feedback about Agentforce DX and report problems by entering an issue in our [GitHub repository](https://github.com/forcedotcom/cli/issues). Check out the [discussion page](https://github.com/forcedotcom/cli/discussions) to read about new features we're considering, add your comments, and propose your own.

## Release Notes

See [Salesforce CLI Release Notes for Agentforce DX](https://developer.salesforce.com/docs/ai/agentforce/guide/agent-dx-release-notes.md) for release notes specific to Agentforce DX.

See [Salesforce CLI Release Notes](https://github.com/forcedotcom/cli/blob/main/releasenotes/README.md) for the broader release notes for Salesforce CLI. Those release notes show details for the latest stable release and the next release candidate. They don't include the changes for the `sf agent` commands.

## See Also

- [_Salesforce Help_: Build Enterprise-Ready Agents with Agentforce Builder](https://help.salesforce.com/s/articleView?id=ai.agent_builder_intro.htm&type=5)
- [_Salesforce DX Developer Guide_: How Salesforce DX Tooling Changes the Way You Work](https://developer.salesforce.com/docs/atlas.en-us.sfdx_dev.meta/sfdx_dev/sfdx_dev_intro)
- [_Trailhead_: Agentforce Basics](https://trailhead.salesforce.com/content/learn/modules/einstein-copilot-basics)
