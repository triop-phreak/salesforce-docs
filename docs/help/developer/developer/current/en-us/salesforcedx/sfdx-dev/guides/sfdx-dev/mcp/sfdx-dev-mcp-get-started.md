---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 66fcc73e7587dc63bf9d7d0d3fe2608cdde5f551599111e805b03bd3c5d28248
title: Quick Start Using the VS Code With Copilot MCP Client
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/salesforcedx/sfdx-dev/guides/sfdx-dev/mcp/sfdx-dev-mcp-get-started.md
canonical_url: https://developer.salesforce.com/docs/platform/sfdx-dev/guide/sfdx-dev-mcp-get-started.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 11d930789f235c44579fd4687c2fc9d1d4349d2156e12e9fb44c1a31f545e73e
products:
  - Salesforce Platform
---

# Quick Start Using the VS Code With Copilot MCP Client

Get started with the Salesforce DX MCP Server using Visual Studio Code (VS Code) as the MCP client. After you configure it with the Salesforce DX MCP Server, you then use GitHub Copilot and natural language to easily execute typical Salesforce DX development tasks, such as creating scratch orgs, deploying or retrieving metadata, and viewing org records.

For the best getting-started experience, make sure that you have a standard Salesforce DX environment set up on your computer. In particular:

- [Install Node.js on your computer.](https://nodejs.org/en) We recommend you use the [Active LTS version](https://nodejs.org/en/about/previous-releases).
- [Install Salesforce CLI on your computer.](https://developer.salesforce.com/docs/atlas.en-us.sfdx_setup.meta/sfdx_setup/sfdx_setup_install_cli.htm#sfdx_setup_install_cli)
- [Install VS Code on your computer.](https://code.visualstudio.com/docs)
- [Create a Salesforce DX project and open it in VS Code. ](https://developer.salesforce.com/docs/atlas.en-us.sfdx_dev.meta/sfdx_dev/sfdx_dev_ws_create_new.htm)You can also clone an example repo, such as [dreamhouse-lwc](https://developer.salesforce.com/docs/atlas.en-us.sfdx_dev.meta/sfdx_dev/sfdx_dev_intro_sample_repo.htm), which is a ready-to-use DX project that contains a simple Salesforce application, with metadata and test data.
- [Authorize at least one development Salesforce org to use with your DX project](https://developer.salesforce.com/docs/atlas.en-us.sfdx_dev.meta/sfdx_dev/sfdx_dev_auth_web_flow.htm), such as a Trailhead playground, sandbox, scratch org, or Developer Edition org, and set it as your default org.

  If you want to create a scratch org using MCP, then you must also authorize a Dev Hub org.

You also need a [GitHub account](https://github.com/).

Okay, let’s do it!

1.  Create a `.vscode/mcp.json` file at the root of your DX project and add this JSON:

    ```nolang
     {
      "servers": {
        "Salesforce DX": {
          "command": "npx",
          "args": ["-y", "@salesforce/mcp@latest",
                   "--orgs", "DEFAULT_TARGET_ORG",
                   "--toolsets", "orgs,metadata,data,users,testing"]
        }
      }
    }
    ```

    You can also configure the DX MCP Server globally by editing the VS Code [settings.json](https://code.visualstudio.com/docs/configure/settings#_settings-file-locations) file and adding a similar JSON snippet but contained in an `mcp:servers` section.

    The `--orgs` flag is required and specifies the authorized orgs you're allowing the DX MCP Server to access. The `--toolsets` flag specifies the toolsets it should consult when determining the specific tool to run. See [Configure the Salesforce DX MCP Server for Your Environment](https://developer.salesforce.com/docs/platform/sfdx-dev/guide/sfdx-dev-mcp-server.md#configure-the-salesforce-dx-mcp-server-for-your-environment) for the available values for the two flags.

2.  Open VS Code, go to **View -\> Command Palette** and find and click **MCP: List Servers**.

    **tip:** You can also get to the command palette by pressing Ctrl+Shift+P (Windows or Linux) or Command-Shift-P (macOS).

3.  Click **Salesforce DX**, then **Start Server**.

    Click **Yes** if you’re asked if the DX MCP Server is trustworthy.

    Check the **Output** tab for the server status and errors. The output also shows information such as the MCP tools and toolsets that were registered, and which MCP tool registration was skipped because they’re not generally available (NON-GA).

    When the DX MCP Server is ready, you see a message like this (your server version might be different):

    ```nolang
    ✅ Salesforce MCP Server v0.21.2 running on stdio
    ```

4.  **Run Chat: Open Chat (Agent)** from the command palette to start a new GitHub Copilot chat session. If necessary, you’re asked to log in to GitHub and authorize VS Code to access it.

    Be sure your GitHub Copilot chat window is in Agent mode; if you're in Ask or Edit mode, use the [little drop-down](https://github.blog/ai-and-ml/github-copilot/copilot-ask-edit-and-agent-modes-what-they-do-and-when-to-use-them/) to switch.

5.  In the GitHub Copilot chat window, use natural language to explain what you want to do. The DX MCP Server determines which configured tool to use, and then shows it to you along with other information. Review the chosen tool and parameters, then click **Continue** to run the tool and see the results of your request.

    Try out these sample prompts:

    - _Do I have any active scratch orgs? What about inactive scratch orgs?_
    - _Show me all the available information about all my orgs._
    - _Show me all the accounts in the org with the alias `my-org`._
    - _Deploy the Apex classes in my DX project to the org with the alias `my-org`._
    - _Retrieve all agents from my org._

6.  To stop, restart, or view the DX MCP Server configuration, run the **MCP: List Servers** command, click **Salesforce DX**, then click the appropriate option.

**See Also**

- [_GitHub_: Salesforce DX MCP Server Repository](https://github.com/salesforcecli/mcp)
