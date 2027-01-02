---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2d4bd8bbb17f2babe4b041542867935d813ad1465bdf9d1b7d857b8dcb4be30e
title: Mobile Development Plugin Dependencies
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/mobile-offline/guides/mobile-offline/dx/dx-mobile-dev-plugin-dependencies.md
canonical_url: https://developer.salesforce.com/docs/platform/mobile-offline/guide/dx-mobile-dev-plugin-dependencies.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ee0789f96c28100e20dac9d2dab0fc0c0a83688d22be31a2fedd8fdb4e97ffb3
products:
  - Mobile App
---

# Mobile Development Plugin Dependencies

Review the plugin dependencies, supporting skills, related skills, and command-line tools that the Salesforce Mobile Development plugin relies on.

## Plugin Dependencies

A plugin declares the other plugins that it requires in the `dependencies` array of its `.claude-plugin/plugin.json` manifest. The Mobile Development plugin declares no plugin dependencies. This excerpt from the manifest shows the empty `dependencies` array.

```json
{
  "name": "mobile-development",
  "displayName": "Salesforce Mobile Development",
  "version": "0.2.1",
  "dependencies": [],
  "skills": "./skills/"
}
```

When you install the plugin, no other plugins from the `salesforce` marketplace are installed with it. The plugin relies on the supporting skills and tools described in the next sections instead.

## Supporting Skills for Native Apps

The `mobile-apps-create` skill hands off native app work to four platform skills. These skills are published from the Mobile SDK and Agentforce SDK repositories, not from the sf-skills repository, so they aren't part of the plugin.

Installing the supporting skills in advance isn't required. When a request needs a skill that isn't installed, the agent asks for permission to run its install command. If you decline, the workflow stops, because the supporting skill owns the SDK setup steps.

| Skill                          | Use For                        | Repository                                                                                                |
| ------------------------------ | ------------------------------ | --------------------------------------------------------------------------------------------------------- |
| `ios-mobile-sdk`               | Mobile SDK apps on iOS         | [forcedotcom/SalesforceMobileSDK-Templates](https://github.com/forcedotcom/SalesforceMobileSDK-Templates) |
| `android-mobile-sdk`           | Mobile SDK apps on Android     | [forcedotcom/SalesforceMobileSDK-Templates](https://github.com/forcedotcom/SalesforceMobileSDK-Templates) |
| `integrate-agentforce-ios`     | Agentforce SDK apps on iOS     | [salesforce/AgentforceMobileSDK-iOS](https://github.com/salesforce/AgentforceMobileSDK-iOS)               |
| `integrate-agentforce-android` | Agentforce SDK apps on Android | [salesforce/AgentforceMobileSDK-Android](https://github.com/salesforce/AgentforceMobileSDK-Android)       |

To install the supporting skills ahead of time, for example, in an environment where the agent can't run terminal commands, run the commands for the skills that you need.

```bash
npx --yes skills add forcedotcom/SalesforceMobileSDK-Templates --skill ios-mobile-sdk --yes
npx --yes skills add forcedotcom/SalesforceMobileSDK-Templates --skill android-mobile-sdk --yes
npx --yes skills add salesforce/AgentforceMobileSDK-iOS --skill integrate-agentforce-ios --yes
npx --yes skills add salesforce/AgentforceMobileSDK-Android --skill integrate-agentforce-android --yes
```

## Related Skills

The `mobile-platform-native-capabilities-integrate` skill refers requests to choose and style Lightning base components and SLDS blueprints to the `design-systems-slds-apply` skill in the sf-skills repository. That skill isn't required to use the plugin.

The two LWC skills also refer to each other. Use `mobile-platform-native-capabilities-integrate` to build device features into a component, and `mobile-platform-offline-validate` to review the component for offline priming.

## Command-Line Tools and Packages

The skills run these tools in your local environment.

| Tool or Package                                | Version             | Required By                                              |
| ---------------------------------------------- | ------------------- | -------------------------------------------------------- |
| `npx`                                          | 9.0.0 or later      | `mobile-apps-create`, `mobile-platform-offline-validate` |
| `npm`                                          | 9.0.0 or later      | `mobile-platform-offline-validate`                       |
| `eslint`                                       | 8.0.0 or later      | `mobile-platform-offline-validate`                       |
| `@salesforce/eslint-plugin-lwc-graph-analyzer` | No minimum declared | `mobile-platform-offline-validate`                       |

The `mobile-platform-offline-validate` skill resolves `@salesforce/eslint-plugin-lwc-graph-analyzer` from your working directory. To install and configure the analyzer, see [Validate Lightning Web Components for Offline Use](https://developer.salesforce.com/docs/platform/mobile-offline/guide/dx-validate-lwc-offline.md).

The supporting skills for native apps have their own requirements, such as Xcode for iOS and Android Studio, Gradle, and Java 17 for Android. For the full list, see [Install Mobile Skills](https://developer.salesforce.com/docs/platform/mobile-offline/guide/dx-mobile-skills-install.md).
