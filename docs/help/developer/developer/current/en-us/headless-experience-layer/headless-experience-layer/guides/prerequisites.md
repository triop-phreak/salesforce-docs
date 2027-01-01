---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a947ca0f0e3513205b8efc869dde6f89b912b6861ca403dedd7cdd2d5b51434d
title: Prerequisites
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/headless-experience-layer/headless-experience-layer/guides/prerequisites.md
canonical_url: https://developer.salesforce.com/docs/platform/hxl/guide/prerequisites.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 45bc260193bce162f5020735401a64c1ced5197fdaaf2c0dab7662ac683c677a
products:
  - Salesforce Platform
---
# Prerequisites

Before you build with the Headless Experience Layer (HXL), set up a Salesforce DX (SFDX) project. With the SFDX tools, you can get started quickly by using the Salesforce CLI, the VS Code editor with the Salesforce Extension Pack, Salesforce DX projects, and scratch or sandbox orgs.

## Install Extensions for HXL Development

To simplify your development, we recommend that you install VS Code and the related Salesforce extensions.

1. [Install Visual Studio Code](https://code.visualstudio.com/download).
2. [Install the Salesforce Extension Pack (Expanded)](https://marketplace.visualstudio.com/items?itemName=salesforce.salesforcedx-vscode-expanded).
3. In VS Code settings, find the **Enable Widget Preview** setting and turn it on. After enabling this setting, you can right-click any widget file in the `uiWidgets` folder to preview it. Alternatively, you can open a widget file, then open the Command Palette (⇧⌘P) and enter **SFDX: Open in Widget Preview**.

![The widget preview window showing how a widget looks like](https://developer.salesforce.com/docs/media/quickstart-preview-widget.png '{"class": "image-md"}')
## Turn On HXL Widget Builder (Beta)

Headless Experience Layer (HXL) Widget Builder is a visual workspace for creating widgets. Start from a template, use AI assistance, or add components yourself. To use HXL Widget Builder, turn it on.

1. From Setup, in the Quick Find box, enter `Headless Experience Layer (HXL) Settings`, and then select **Headless Experience Layer (HXL) Settings**.
2. Turn on Headless Experience Layer Widget Builder (Beta).

After the setting is on, **Open HXL Widget Builder** appears. You can also open Builder from the **Widgets** page.

**See Also**

- [Add and Modify Widgets in Setup](https://developer.salesforce.com/docs/platform/hxl/guide/hxl-widgets-setup.md)

## Set Up a Salesforce DX Project

HXL widgets are source-based metadata that you develop locally and deploy to your org. Set up a Salesforce DX (SFDX) project and connect it to your Salesforce org.

1. [Install the Salesforce CLI](https://developer.salesforce.com/docs/atlas.en-us.sfdx_setup.meta/sfdx_setup/sfdx_setup_install_cli.htm). With Salesforce CLI, you can use the `sf project` commands to deploy, retrieve, and track source files.
2. [Authorize your org](https://developer.salesforce.com/docs/atlas.en-us.sfdx_dev.meta/sfdx_dev/sfdx_dev_auth.htm). Connect the CLI to your target org so that you can deploy and retrieve metadata.

```bash
sf org login web --alias hxl-quickstart --set-default --instance-url https://MyDomainName.my.salesforce.com
```

3. Create an SFDX project.

```bash
sf project generate --name hxlQuickStart
```

Alternatively, if you have installed the Salesforce Extension Pack, open the Command Palette (⇧⌘P) and enter **SFDX: Create Project**.

- **Project template**: Standard
- **Project name**: hxlQuickStart

## How to Build a Rich UI Experience

Describe your UI as declarative JSON, preview it natively across surfaces, and copy the resulting widget definitions into your project. The playground is the fastest way to learn HXL concepts and prototype widgets.

For a guided walkthrough, see [Build a Widget](https://developer.salesforce.com/docs/platform/hxl/guide/quickstart/hxl-quickstart-build.md).

Alternatively, vibe code your widgets in an AI-assisted development environment. Agentforce Vibes provides tooling to generate and refine widgets with AI assistance. See [Use Agentforce Vibes to Create HXL Widgets](https://developer.salesforce.com/docs/platform/hxl/guide/quickstart/hxl-vibes.md).

Choose a target channel, [Agentforce](https://developer.salesforce.com/docs/platform/hxl/guide/build-rich-ui/agentforce-action-output.md), [Enhanced Chat v2](https://developer.salesforce.com/docs/platform/hxl/guide/build-rich-ui/hxl-enhanced-chat.md), or [MCP-based channels](https://developer.salesforce.com/docs/platform/hxl/guide/build-rich-ui/hxl-mcp-channels.md), such as Claude and Slackbot.
