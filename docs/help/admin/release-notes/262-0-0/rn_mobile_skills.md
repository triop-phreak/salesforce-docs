---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 084af2f8d7a8e372671f8cd7c7ca177685a0901f2c313fec782b04e524c3004f
title: Build Native Mobile Apps Faster with Mobile Procode Skills
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_mobile_skills.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_mobile_skills.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f45aa45899d2c119cc97c8f6279735b8f8ecd55debe72fb85fb7bd23517d8408
description: Describe the app that you want in natural language, then build production-quality native iOS and Android apps on the Salesforce Mobile SDK and Agentforce SDK. Mobile Procode Skills are reusable AI agent capabilities that scaffold a new app, configure authentication, set up offline storage and sync, and add features such as biometric login and an Agentforce chat panel. Use the skills in AI coding environments such as Agentforce Vibes, Claude Code, and Cursor, so that you can focus on building features instead of wiring up infrastructure.
products:
  - Cross Cloud
release: "262"
---
# Build Native Mobile Apps Faster with Mobile Procode Skills

Describe the app that you want in natural language, then build production-quality native iOS and Android apps on the Salesforce Mobile SDK and Agentforce SDK. Mobile Procode Skills are reusable AI agent capabilities that scaffold a new app, configure authentication, set up offline storage and sync, and add features such as biometric login and an Agentforce chat panel. Use the skills in AI coding environments such as Agentforce Vibes, Claude Code, and Cursor, so that you can focus on building features instead of wiring up infrastructure.

**Where:** This change applies to the Salesforce Mobile SDK in Enterprise, Performance, Unlimited, and Developer editions.

**Why:** Mobile Skills give your AI agent the domain knowledge to build a Salesforce mobile app across its full lifecycle, from initial project setup through feature development. Each skill knows the correct project template, dependencies, and patterns, so that the generated code is production quality and yours to keep. The Mobile Skills library includes these capabilities.

- Create a Mobile SDK app from scratch, or add Mobile SDK to an existing iOS or Android app.
- Set up encrypted on-device storage with SmartStore and bidirectional sync with MobileSync.
- Configure offline-first behavior, including cache policies and handling for network transitions, failed syncs, and dirty records.
- Generate authentication and login flows, and add biometric authentication such as Face ID, Touch ID, or Android biometrics.

![Screenshot displaying Agentforce Vibes chat panel with the prompt to create a mobile app and Mobile-apps-create skill being invoked by the agent .](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-262-0-0-production-enus/e945111b-3e0a-4011-accc-d5949363bfcc/salesforce_release_notes/images/mobile_apps_create_skills.png)

![Screenshot displaying the login page of the app after it launched in a simulator](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-262-0-0-production-enus/e945111b-3e0a-4011-accc-d5949363bfcc/salesforce_release_notes/images/mobile_app_create_skills_app.png)

**How:** The [mobile-apps-create](https://github.com/forcedotcom/sf-skills/tree/main/skills/mobile-apps-create) skills are part of the open-source [forcedotcom/sf-skills](https://github.com/forcedotcom/sf-skills) repository and follow the open Agent Skills specification. In Agentforce Vibes, the skills are available out of the box. To add them to another AI coding environment, such as Claude Code, Cursor, OpenCode, or Codex, run this command:

```
npx skills add https://github.com/forcedotcom/sf-skills --skill mobile-apps-create
```

Then describe the app that you want to build. The `mobile-apps-create` skill is the primary entry point. It identifies your SDK family and platform, then routes your request to the sub-skill that does the work.

#### See Also

- [_Salesforce Developers_: Build Native Mobile Apps with Mobile Procode Skills](https://developer.salesforce.com/docs/atlas.en-us.mobile_offline.meta/mobile_offline/dx_mobile_skills.htm)
- [_Salesforce Developers_: Build a Mobile App with Mobile Skills](https://developer.salesforce.com/docs/atlas.en-us.mobile_offline.meta/mobile_offline/dx_mobile_skills_use.htm)