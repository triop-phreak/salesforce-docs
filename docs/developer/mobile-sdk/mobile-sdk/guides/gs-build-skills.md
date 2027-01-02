---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 337631801af25927f7fc14317f47b2c3be4673e2b6ec9836fcd6cf7bdbba56c9
title: Build Apps with an Agent Skill
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/mobile-sdk/mobile-sdk/guides/gs-build-skills.md
canonical_url: https://developer.salesforce.com/docs/platform/mobile-sdk/guide/gs-build-skills.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3dc7f57551ecbabc117f3723831ed528e7daa45e711b2b4c93e2559b8cefe89f
products:
  - Mobile App
---
# Build Apps with an Agent Skill

Salesforce Mobile SDK provides **build skills**, packaged instructions that an AI coding agent uses to scaffold and extend Mobile SDK 14.0 apps. Install the skills. Then describe the task in natural language (for example, "create a new iOS Mobile SDK app" or "add SmartStore and MobileSync to my Android app"). The agent applies the correct SDK setup, APIs, and project changes.

## Install the Skills

Install [Node.js](https://developer.salesforce.com/docs/platform/mobile-sdk/guide/install-node-js.md) so that `npx` is available. You also need an external client app or a connected app. See [Create an External Client App](https://developer.salesforce.com/docs/platform/mobile-sdk/guide/eca-create.md) or [Creating a Connected App](https://developer.salesforce.com/docs/platform/mobile-sdk/guide/connected-apps-creating.md).

The open-source Mobile SDK Templates repository publishes the skills. For a new app, run this command in the folder where the agent creates the project. For an existing app, run the command from the project root:

```bash
npx skills add forcedotcom/SalesforceMobileSDK-Templates
```

Describe the task to your agent. The agent loads the correct skill from your request and your project's platform.

## Available Build Skills

| Skill                | Platform         | What It Does                                                         |
| -------------------- | ---------------- | -------------------------------------------------------------------- |
| `ios-mobile-sdk`     | iOS (Swift)      | Create a new Mobile SDK app, add capabilities to an existing app, or upgrade an existing app. |
| `android-mobile-sdk` | Android (Kotlin) | Create a new Mobile SDK app, add capabilities to an existing app, or upgrade an existing app. |

Each build skill can complete these tasks.

- Create a new app with the Mobile SDK pre-integrated.
- Add authentication (OAuth login) to an existing app.
- Add SmartStore, an encrypted local database.
- Add MobileSync, cloud sync on top of SmartStore.
- Add briefcase sync, which downloads the records in a Salesforce briefcase into SmartStore soups for offline use. The user who logs in must have a briefcase assigned in the org.
- Add biometric authentication: Face ID or Touch ID on iOS, and fingerprint, face, or iris on Android.
- Migrate signed-in users' refresh tokens from Bearer to DPoP without requiring them to log in again. The app calls the SDK's DPoP migration manager at launch and shows a short "Securing your session" screen. This task requires Mobile SDK 14.0.1 or later, and the connected app or external client app must be DPoP-enabled in the org.
- Upgrade an existing app from Mobile SDK 12.x to 13.2.1, or from 13.x to 14.0.

**note:** After the skill runs, build and test your app and review the changes before you commit them.

## Upgrading an Existing App

To upgrade an existing app to a newer Mobile SDK version, use the same build skills. See [Upgrade with an Agent Skill](https://developer.salesforce.com/docs/platform/mobile-sdk/guide/migration-upgrade-skills.md). To upgrade from Mobile SDK 13.2 to 14.0, see [Migrate All Apps from 13.2 to 14.0](https://developer.salesforce.com/docs/platform/mobile-sdk/guide/migrate-all-apps-from-13.2-to-14.0.md).

## Related Resources

- The skills on this page are in the [Mobile SDK Templates repository](https://github.com/forcedotcom/SalesforceMobileSDK-Templates).
- [Build Native Mobile Apps with Mobile Procode Skills](https://developer.salesforce.com/docs/atlas.en-us.mobile_offline.meta/mobile_offline/dx_mobile_skills.htm) documents a separate skill library. Install those skills from [forcedotcom/sf-skills](https://github.com/forcedotcom/sf-skills).
