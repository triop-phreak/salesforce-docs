---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: aa235742d91ecfc43acef479d8725f50955d84a56cd840b327c2cb9f85586d46
title: Install the Salesforce Mobile Development Plugin
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/mobile-offline/guides/mobile-offline/dx/dx-mobile-dev-plugin-install.md
canonical_url: https://developer.salesforce.com/docs/platform/mobile-offline/guide/dx-mobile-dev-plugin-install.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 56a9a5359df4d70887467bc005a635ebca045ad0e3aa8e686977ca9177eb892c
products:
  - Mobile App
---

# Install the Salesforce Mobile Development Plugin

Register the Salesforce plugin marketplace and install the Mobile Development plugin in Claude Code, or install individual mobile skills in any AI coding environment that supports the Agent Skills specification.

Choose an installation method based on your AI coding environment.

| Environment                                     | Installation Method                                                                                |
| ----------------------------------------------- | -------------------------------------------------------------------------------------------------- |
| Agentforce Vibes                                | None. The mobile skills are installed and updated automatically.                                   |
| Claude Code                                     | Install the `mobile-development` plugin from the `salesforce` marketplace to get all three skills. |
| Cursor, OpenCode, Codex, and other environments | Install each skill that you want with `npx skills add`.                                            |

## Prerequisites

Before you install the plugin, review the [prerequisites](https://developer.salesforce.com/docs/platform/mobile-offline/guide/dx-mobile-dev-plugin.md#prerequisites) for the Mobile Development plugin. To build native iOS or Android apps, also set up the native build tools and connected app described in [Install Mobile Skills](https://developer.salesforce.com/docs/platform/mobile-offline/guide/dx-mobile-skills-install.md).

## Install the Plugin in Claude Code

The plugin is published in the `salesforce` marketplace, which is defined in the [forcedotcom/sf-skills](https://github.com/forcedotcom/sf-skills) repository. Register the marketplace, and then install the plugin from it.

1.  Start Claude Code in your project directory.

2.  Register the Salesforce plugin marketplace.

    ```text
    /plugin marketplace add forcedotcom/sf-skills
    ```

3.  Install the Mobile Development plugin from the `salesforce` marketplace.

    ```text
    /plugin install mobile-development@salesforce
    ```

4.  Verify the installation. Run `/plugin`, and confirm that `mobile-development` appears in the list of installed plugins. If the skills aren't available yet, restart Claude Code.

The plugin's skills are now available. Claude Code loads a skill automatically when your prompt matches its description. To invoke a skill directly, use the plugin namespace, for example, `/mobile-development:mobile-apps-create`.

## Update the Plugin

To get the latest version of the plugin, run `/plugin` in Claude Code, and update the `salesforce` marketplace from the menu.

## Install Individual Skills with npx

In AI coding environments that support the Agent Skills specification, install only the skills that you need. Run the command for each skill from your terminal.

- To build native iOS and Android apps:

  ```bash
  npx skills add https://github.com/forcedotcom/sf-skills --skill mobile-apps-create
  ```

- To integrate native device capabilities into an LWC:

  ```bash
  npx skills add https://github.com/forcedotcom/sf-skills --skill mobile-platform-native-capabilities-integrate
  ```

- To validate an LWC for offline use:

  ```bash
  npx skills add https://github.com/forcedotcom/sf-skills --skill mobile-platform-offline-validate
  ```

After you install a skill, open your AI assistant and confirm that the skill appears in your list of available skills.

## Supporting Skills

When `mobile-apps-create` needs a platform-specific supporting skill that isn't installed, the agent asks for permission to install it. For the list of supporting skills and their installation commands, see [Mobile Development Plugin Dependencies](https://developer.salesforce.com/docs/platform/mobile-offline/guide/dx-mobile-dev-plugin-dependencies.md).

## Next Steps

- Review the trigger phrases and example prompts for each skill in [Mobile Development Plugin Skills Reference](https://developer.salesforce.com/docs/platform/mobile-offline/guide/dx-mobile-dev-plugin-skills.md).
- Build your first app with [Build a Mobile App with Mobile Skills](https://developer.salesforce.com/docs/platform/mobile-offline/guide/dx-mobile-skills-use.md).
- If the plugin or a skill doesn't load, see [Troubleshoot the Mobile Development Plugin](https://developer.salesforce.com/docs/platform/mobile-offline/guide/dx-mobile-dev-plugin-troubleshoot.md).
