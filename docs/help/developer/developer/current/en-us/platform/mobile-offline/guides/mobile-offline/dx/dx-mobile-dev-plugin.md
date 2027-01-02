---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a8b60e54a2f10ba21cdbee17be68a45fc569c4000e378b000a35f59df8c7dcde
title: Use the Salesforce Mobile Development Plugin
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/mobile-offline/guides/mobile-offline/dx/dx-mobile-dev-plugin.md
canonical_url: https://developer.salesforce.com/docs/platform/mobile-offline/guide/dx-mobile-dev-plugin.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e98f4dcf59cf17e3cb740cffa78a510b3cef0b1905f68f6a8f7e06d1adfe05e6
products:
  - Mobile App
---

# Use the Salesforce Mobile Development Plugin

The Salesforce Mobile Development plugin bundles the Mobile Skills into a single package that you install in your AI coding environment. Use it to build native iOS and Android apps with the Salesforce Mobile SDK and Agentforce SDK, add native device capabilities to Lightning web components (LWCs), and validate components for offline use.

The plugin, named `mobile-development`, is published in the `salesforce` plugin marketplace in the [forcedotcom/sf-skills](https://github.com/forcedotcom/sf-skills) repository. Instead of installing each skill separately, install the plugin one time to get all three mobile skills. Your AI agent then loads the right skill when your prompt matches what the skill does.

## When to Use the Plugin

Use the Mobile Development plugin when you want your AI agent to:

- Scaffold a new native Salesforce mobile app, or add Mobile SDK to an existing iOS or Android app.
- Add Salesforce authentication, biometric login, offline storage with SmartStore, or data sync with MobileSync to a native app.
- Embed an Agentforce agent in a native iOS or Android app.
- Build an LWC that uses a native device feature, such as the barcode scanner, biometrics, location, or NFC.
- Review an LWC for offline-priming compatibility before you ship it in Salesforce Mobile App Plus or the Field Service mobile app.

The plugin doesn't cover non-Salesforce mobile apps, cross-platform frameworks such as React Native, Flutter, or Ionic without Salesforce integration, generic mobile UI design, or generic LWC code review.

## Skills in the Plugin

The plugin contains three skills. Each skill covers a different part of Salesforce mobile development.

| Skill                                           | Surface                     | What It Does                                                                                                                                                                  |
| ----------------------------------------------- | --------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `mobile-apps-create`                            | Native iOS and Android apps | Acts as the entry point for native app work. Identifies the SDK family and platform that you're targeting, then hands off to the matching Mobile SDK or Agentforce SDK skill. |
| `mobile-platform-native-capabilities-integrate` | Lightning web components    | Wires a native device capability from the `lightning/mobileCapabilities` module into an LWC with availability checks, current APIs, and typed error handling.                 |
| `mobile-platform-offline-validate`              | Lightning web components    | Reviews an LWC against the Komaci offline static analyzer requirements and produces a report of findings with code-level fixes.                                               |

For trigger phrases, inputs, outputs, and example prompts for each skill, see [Mobile Development Plugin Skills Reference](https://developer.salesforce.com/docs/platform/mobile-offline/guide/dx-mobile-dev-plugin-skills.md).

## Supported Platforms

The `mobile-apps-create` skill generates native code for these platforms.

| Platform | Language |
| -------- | -------- |
| iOS      | Swift    |
| Android  | Kotlin   |

For the supporting skills that generate the code, see [Mobile Development Plugin Dependencies](https://developer.salesforce.com/docs/platform/mobile-offline/guide/dx-mobile-dev-plugin-dependencies.md).

The two LWC skills produce Lightning web components that run in the Salesforce mobile app and the Field Service mobile app on both iOS and Android.

## Prerequisites

Before you install the plugin, make sure that you have:

- An AI coding environment that supports plugins or the Agent Skills specification, such as Claude Code, Agentforce Vibes, Cursor, OpenCode, or Codex.
- Access to a Salesforce org.
- Node.js and npm 9.0.0 or later. The skills use `npx` to install supporting skills and run the Komaci analyzer.

To build native apps, you also need:

- The [Salesforce CLI](https://developer.salesforce.com/tools/salesforcecli).
- The native build tools for your target platform, such as Xcode on macOS for iOS or Android Studio for Android.
- A connected app with a client ID and callback URI. The generated app uses these values for OAuth login to your org.

For the full list, see [Install Mobile Skills](https://developer.salesforce.com/docs/platform/mobile-offline/guide/dx-mobile-skills-install.md).

**note:** This documentation applies to version 0.2.1 of the `mobile-development` plugin. For changes in later versions, see the plugin [changelog](https://github.com/forcedotcom/sf-skills/blob/main/plugins/builder/mobile-development/CHANGELOG.md).

The Salesforce skills library changes frequently. Skills can be renamed, restructured, or removed between releases, and they don't follow the same stability guarantees as generally available platform APIs. The [forcedotcom/sf-skills](https://github.com/forcedotcom/sf-skills) repository is always the source of truth.

## Plugin Topics

- **[Install the Salesforce Mobile Development Plugin](https://developer.salesforce.com/docs/platform/mobile-offline/guide/dx-mobile-dev-plugin-install.md)**

  Register the Salesforce plugin marketplace and install the Mobile Development plugin in Claude Code, or install individual mobile skills with `npx skills add`.

- **[Mobile Development Plugin Skills Reference](https://developer.salesforce.com/docs/platform/mobile-offline/guide/dx-mobile-dev-plugin-skills.md)**

  Review the purpose, trigger phrases, inputs, outputs, and example prompts for each skill in the plugin.

- **[Mobile Development Plugin Dependencies](https://developer.salesforce.com/docs/platform/mobile-offline/guide/dx-mobile-dev-plugin-dependencies.md)**

  Review the plugin dependencies, supporting skills, and command-line tools that the Mobile Development plugin relies on.

- **[Troubleshoot the Mobile Development Plugin](https://developer.salesforce.com/docs/platform/mobile-offline/guide/dx-mobile-dev-plugin-troubleshoot.md)**

  Resolve common installation, native app, and LWC issues.

## Related Resources

- [forcedotcom/sf-skills](https://github.com/forcedotcom/sf-skills): Source repository for the Mobile Development plugin and the Salesforce skills library
- [Mobile Development plugin changelog](https://github.com/forcedotcom/sf-skills/blob/main/plugins/builder/mobile-development/CHANGELOG.md): Release history for the plugin
- [Agent Skills specification](https://agentskills.io/): The open specification that the skills follow
- [Build Native Mobile Apps with Mobile Procode Skills](https://developer.salesforce.com/docs/platform/mobile-offline/guide/dx-mobile-skills.md): Overview of the native app capabilities of the Mobile Skills
- [Build Mobile LWCs with Mobile Skills](https://developer.salesforce.com/docs/platform/mobile-offline/guide/dx-mobile-skills-lwc.md): Overview of the LWC Mobile Skills
- [Use MCP Tools for Mobile LWC and Offline Development (Beta)](https://developer.salesforce.com/docs/platform/mobile-offline/guide/dx-mobile-mcp-tools.md): MCP tools that provide grounding for mobile LWC development
- [Validate Lightning Web Components for Offline Use](https://developer.salesforce.com/docs/platform/mobile-offline/guide/dx-validate-lwc-offline.md): Install and configure the Komaci offline static analyzer
