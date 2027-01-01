---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9ba87a8b3e343ca75a2d636876108e719df363e6b0988decf158fb6cc528fcfa
title: Build Multi-Framework Apps with Angular
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_headless360_mfw_angular.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_headless360_mfw_angular.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 39299ce4803f33b17d3b1b66a1340e1856b09c1783f2f3757c7026c558e4c40f
description: Angular joins React as a supported frontend framework for Salesforce Multi-Framework. Build web apps with Angular and the standard Angular CLI, and run them directly on the Salesforce Platform with access to Salesforce data, security, and governance. As with React, you can build internal-facing apps for employees and external-facing apps for customers and partners.
products:
  - Cross Cloud
release: "264"
---
# Build Multi-Framework Apps with Angular

Angular joins React as a supported frontend framework for Salesforce Multi-Framework. Build web apps with Angular and the standard Angular CLI, and run them directly on the Salesforce Platform with access to Salesforce data, security, and governance. As with React, you can build internal-facing apps for employees and external-facing apps for customers and partners.

**Where:** This change applies to Lightning Experience in Enterprise, Performance, Unlimited, Developer, and Partner Developer editions hosted on Hyperforce.

**When:** This change is available starting in September 2026.

**Why:** With Angular support, your team can bring existing Angular skills, libraries, and apps to the Salesforce Platform.

- Scaffold your app using the `angularinternalapp` and `angularexternalapp` templates that come pre-wired with platform integration.
- Manage your app as a UIBundle metadata type, using familiar Salesforce DX workflows and CLI commands.
- Query and mutate Salesforce records with the framework-agnostic Data SDK, which enforces object-level security, field-level security, and sharing rules on every request.
- Add features such as object search and the Agentforce Conversation Client.

**How:** Generate an Angular app from the internal or external template with the `sf template generate project` CLI command. Install dependencies and run a local dev server with the standard Angular CLI, and preview your changes in VS Code before you deploy the app as a UIBundle. To build with AI assistance, use Agentforce Vibes or your own agentic IDE.

#### See Also

- [_Salesforce Multi-Framework Developer Guide_](https://developer.salesforce.com/docs/platform/multiframework/guide/multiframework-overview.html)