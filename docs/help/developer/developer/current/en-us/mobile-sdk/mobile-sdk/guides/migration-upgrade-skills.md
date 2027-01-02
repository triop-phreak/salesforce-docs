---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ace51c55e9be0d1af6c267049bfea7f7dfc7ef7daaf06fc75f16447550c0d43b
title: Upgrade with an Agent Skill
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/mobile-sdk/mobile-sdk/guides/migration-upgrade-skills.md
canonical_url: https://developer.salesforce.com/docs/platform/mobile-sdk/guide/migration-upgrade-skills.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d5933f49c96966c6bf36d926ebeb5ad24078254fd192bb75664b47064f0fffc0
products:
  - Mobile App
---
# Upgrade with an Agent Skill

Salesforce Mobile SDK provides agent skills, packaged instructions that an AI coding agent uses to upgrade an app. The same `ios-mobile-sdk` and `android-mobile-sdk` skills that build apps also upgrade them. Install the skills. Then describe the task in natural language (for example, "upgrade my iOS app to Mobile SDK 14.0"). The agent updates your dependencies, build configuration, and code for removed and changed APIs.

## Install the Skills

Install [Node.js](https://developer.salesforce.com/docs/platform/mobile-sdk/guide/install-node-js.md) so that `npx` is available.

The open-source Mobile SDK Templates repository publishes the skills. Run this command from the root of the app that you want to upgrade:

```bash
npx skills add forcedotcom/SalesforceMobileSDK-Templates
```

Describe the upgrade to your agent. The agent loads the correct skill from your request, your project's platform, and the SDK version that the app uses now.

## Available Upgrade Paths

| Skill                | Platform         | Upgrade Path                                |
| -------------------- | ---------------- | ------------------------------------------- |
| `ios-mobile-sdk`     | iOS (Swift)      | Mobile SDK 13.x to 14.0                     |
| `ios-mobile-sdk`     | iOS (Swift)      | Mobile SDK 12.x to 13.2.1                   |
| `ios-mobile-sdk`     | iOS (Swift)      | Mobile SDK 12.x to 14.0 (two steps, in order) |
| `android-mobile-sdk` | Android (Kotlin) | Mobile SDK 13.x to 14.0                     |
| `android-mobile-sdk` | Android (Kotlin) | Mobile SDK 12.x to 13.2.1                   |
| `android-mobile-sdk` | Android (Kotlin) | Mobile SDK 12.x to 14.0 (two steps, in order) |

The skill detects the Mobile SDK version that the app uses now and picks the matching upgrade. To upgrade from 12.x to 14.0, the skill upgrades to 13.2.1 first and builds the app before it upgrades to 14.0.

The skills apply to native Swift (iOS) and Kotlin (Android) apps. A native app on any Mobile SDK 13.x release, including 13.0 and 13.1, can use the 13-to-14 skill. A native app on Mobile SDK 12.x can use the 12-to-13 skill. For React Native and Hybrid apps, follow [Migrate All Apps from 13.2 to 14.0](https://developer.salesforce.com/docs/platform/mobile-sdk/guide/migrate-all-apps-from-13.2-to-14.0.md). To upgrade from a version earlier than 12.0, or to upgrade a React Native or Hybrid app from a version earlier than 13.2, start with [Migrating from Earlier Releases](https://developer.salesforce.com/docs/platform/mobile-sdk/guide/migration-migrating-from-earlier.md).

**note:** After the skill runs, build and test your app and review the changes before you commit them.

## Building New Apps with Skills

The `ios-mobile-sdk` and `android-mobile-sdk` skills also create a new Mobile SDK app or add capabilities—authentication, SmartStore, MobileSync, briefcase sync, biometric authentication, and DPoP refresh-token migration—to an existing app. See [Build Apps with an Agent Skill](https://developer.salesforce.com/docs/platform/mobile-sdk/guide/gs-build-skills.md) in [Getting Started With Mobile SDK for iOS and Android](https://developer.salesforce.com/docs/platform/mobile-sdk/guide/gs-getting-started.md).

## Related Resources

- The skills on this page are in the [Mobile SDK Templates repository](https://github.com/forcedotcom/SalesforceMobileSDK-Templates).
- [Build Native Mobile Apps with Mobile Procode Skills](https://developer.salesforce.com/docs/atlas.en-us.mobile_offline.meta/mobile_offline/dx_mobile_skills.htm) documents a separate skill library. Install those skills from [forcedotcom/sf-skills](https://github.com/forcedotcom/sf-skills).
