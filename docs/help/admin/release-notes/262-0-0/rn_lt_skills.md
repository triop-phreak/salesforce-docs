---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7a64e6bcf30c9ab4c05590db81106a8674a59e9eb957e52fd30ba87fa1b1c227
title: Generate Custom Lightning Type Bundles with Agentforce Vibes Skills
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_lt_skills.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_lt_skills.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0d86465eb78ba31cd0b9d242f803a7575cf7e361a0442e44692398a2ad105d4a
description: Agentforce Vibes now includes a built-in Salesforce skill that helps you generate custom Lightning type metadata faster. It can draft your schema.json and, when you need custom behavior, generate editor.json and renderer.json files for your Lightning web components. This reduces manual setup and helps you configure custom editors and renderers more consistently.
products:
  - Cross Cloud
release: "262"
---
# Generate Custom Lightning Type Bundles with Agentforce Vibes Skills

Agentforce Vibes now includes a built-in Salesforce skill that helps you generate custom Lightning type metadata faster. It can draft your schema.json and, when you need custom behavior, generate editor.json and renderer.json files for your Lightning web components. This reduces manual setup and helps you configure custom editors and renderers more consistently.

**Where:** This change applies to Lightning Experience in Enterprise, Performance, Unlimited, and Developer editions.

**When:** This feature is available starting the week of June 8, 2026.

**How:** Open the Agentforce Vibes panel and enter a natural language prompt to generate metadata. For example: “Generate a custom Lightning type schema for a hotel booking system with an editor override.” Agentforce Vibes automatically loads the `platform-custom-lightning-type-generate` skill and builds your bundle.

#### See Also

- [_Agentforce Vibes Developer Guide_: Set Up Agentforce Vibes Extension](https://developer.salesforce.com/docs/platform/einstein-for-devs/guide/einstein-setup.html)
- [_Agentforce Vibes Developer Guide_: Skills in Agentforce Vibes](https://developer.salesforce.com/docs/platform/einstein-for-devs/guide/skills.html)
- [Salesforce Skills GitHub Repository](https://github.com/forcedotcom/afv-library)
- [_Lightning Types Developer Guide_: Use Agentforce Vibes to Build Custom Lightning Types](https://developer.salesforce.com/docs/platform/lightning-types/guide/lightning-types-skills.html)