---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8bdb8d04d775eb13b36bcc04c74e8a94532334a69c8b820fbd13da063745ebdf
title: Set Up Metadata Visualizer Extension
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/salesforcedx/mdvisualizer/guides/files/mdv-setup-visualizer-extension.md
canonical_url: https://developer.salesforce.com/docs/platform/md-visualizer/guide/mdv-setup-visualizer-extension.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4ccab6fd5a0ad5b2bc0586ed67d8deac98fd383a530cf312776a8c7d341b61ee
products:
  - Salesforce Platform
---
# Set Up Metadata Visualizer Extension

You can use the Metadata Visualizer capabilities by setting up the Metadata Visualizer extension using VS Code, or by accessing it through Agentforce Vibes.

## Set Up Metadata Visualizer Using VS Code

Metadata Visualizer is available in the [VS Code marketplace](https://marketplace.visualstudio.com/items?itemName=salesforce.salesforcedx-vscode) and the [Open VSX registry](https://open-vsx.org/extension/salesforce/salesforcedx-einstein-gpt). Metadata Visualizer is enabled by default. Any developer with access to a Salesforce org can use the extension and visualize metadata in their code.

### Pre-Set Up

Before you begin, ensure that your development environment meets these requirements.

#### Visual Studio Code Version

VS Code releases a new version each month with new features and important bug fixes. You must be on the version of VS Code that's currently supported by us. See [Minimum VS Code version](https://github.com/forcedotcom/salesforcedx-vscode/issues/6449) for more information. You can manually check for updates from **Help > Check for Updates** on Linux and Windows or **Code > Check for Updates** on macOS.

#### Other Prerequisites

Ensure that you have a Salesforce DX project open. To create one, see [Create Project](https://developer.salesforce.com/docs/platform/sfvscode-extensions/guide/create-project.html).

---

### Install Git (Optional)

Checkpoints require Git. Install Git on your machine so that snapshots of your workspace can be created as you work, enabling rollbacks and change tracking across tasks.

Download Git: [https://git-scm.com/downloads](https://git-scm.com/install/)

After installation, confirm that Git is installed by running this command in a terminal:

```text
git --version
```

### Disable Metadata Visualizer in a Salesforce Org

Disable Metadata Visualizer to prevent the extension from being used in VS Code when this org is the default org.

From Setup, enter Agentforce Vibes in the Quick Find box, then select Agentforce Vibes.

**note:** If you don’t see Agentforce Vibes as an option under Setup in your org, it’s probably not available in that edition.

### Enable Metadata Visualizer in VS Code

You can enable Metadata Visualizer in VS Code or Agentforce Vibes IDE. Click the Agentforce Vibes icon in the status bar to open the Command Palette, and then select Enable or Disable. Use the Agentforce Vibes status icon in the bottom panel to confirm the current state: when enabled, the icon background matches the status bar color; when disabled, the icon background is brown.
