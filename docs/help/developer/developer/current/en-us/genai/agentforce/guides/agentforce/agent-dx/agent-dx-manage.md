---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a869a0b8e89df08cf386562360826f2f8b20af783c507858ac6a6f01a1e4194b
title: Activate or Deactivate an Agent with Agentforce DX
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/genai/agentforce/guides/agentforce/agent-dx/agent-dx-manage.md
canonical_url: https://developer.salesforce.com/docs/ai/agentforce/guide/agent-dx-manage.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e56f0a87eb34cfa3e51d34e7337d1a8b3589b94aed4bf3c1da83407e8b55cd0c
products:
  - Agentforce
---
# Activate or Deactivate an Agent with Agentforce DX

You can activate or deactivate an agent from VS Code or with a CLI command.

Activating an agent makes it available to users on the channels that your agent is connected to. Deactivating the agent ends its open interactions, and makes it unreachable for all connections.

## Use VS Code Commands

1. In VS Code, open your Salesforce DX project.
1. In Explorer, navigate in your DX project's package directory to one of the metadata component files that makes up your agent:

   - Bot (file extension `.bot-meta.xml` in the `bots` directory)
   - BotVersion (file extension `.botVersion-meta.xml` in the `bots` directory)

1. Right-click the metadata component file and select **AFDX: Activate Agent** or **AFDX: Deactivate Agent**.
   ![VS Code genAiPlannerBundle MD file open and commands to activate or deactivate the agent from a right-click.](https://developer.salesforce.com/media/dx-activate-agent-2.png '{"class": "image-lg"}')

   When activating an agent, if it has more than one version, you're prompted to select the version you want to activate.

## Use CLI Commands

1. Open a terminal (macOS, Linux) or command prompt (Windows) and change to your DX project directory. Or use the integrated terminal in VS Code.
2. Run the `agent activate` command to activate an agent in your org. Specify the `--target-org` flag if you haven't set the org as your default. For example:

   ```bash
   sf agent activate --target-org my-org
   ```

   The command displays the agents that are currently inactive. Use the arrow keys to select the agent you want to activate, then press Return. If there are multiple versions of the agent, you're prompted for the version you want to activate.

   If you know the version and API name of your agent, you can use the `--version` and `--api-name` flags to immediately activate it without being prompted.

Run the `agent deactivate` command in a similar way to deactivate active agents.

## Open an Agent in Agentforce Builder in Your Org

You can open an agent directly in your org's Agentforce Builder UI from VS Code or with a CLI command.

### Use VS Code Commands

1. In VS Code, open your Salesforce DX project.
1. In Explorer, navigate to your agent's `.agent` file or the metadata file in the `aiAuthoringBundle` directory of your DX project's package directory.
1. Right-click the file and select **AFDX: Open Authoring Bundle in Default Org**.

   If the agent has more than one version, you're prompted to select the version you want to open.

### Use CLI Commands

1. Open a terminal (macOS, Linux) or command prompt (Windows) and change to your DX project directory. Or use the integrated terminal in VS Code.
1. Run the `org open agent` command to open an agent in your org's Agentforce Builder UI. Specify `--target-org` if you haven't set the org as your default.

   - To open an agent by its API name:
     ```bash
     sf org open agent --api-name Local_Agent_Info
     ```
   - To open an agent by its authoring bundle API name, use the `--authoring-bundle` flag.

     ```bash
     sf org open agent --authoring-bundle Local_Agent_Info

     ```

     To open a specific version, use the `--version` flag and a version number, such as `--version 2`.

By default, the org opens in your default browser. Use `--browser` to specify `chrome`, `edge`, or `firefox`. To open in incognito mode, add `--private`. To display the navigation URL without launching a browser, add `--url-only`.
