---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 795905ce5fb1e5f2f3762ee18a842e308768472205c74b3f4cf7e03e92765a06
title: Build, Test, and Deploy Salesforce Apps in Codex (Beta)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_headless360_codex.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_headless360_codex.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: eb414223b8a35c3df7c48cbfc39890593c79278019f23a1494729d9f37832d89
description: Plugin support for Codex is Beta. Use Salesforce Development to work with your Salesforce DX project in Codex. Describe tasks in natural language to generate Apex, Flow, and metadata, then review changes before deploying to a selected org. Discover and approve specialized plugins when your task requires capabilities beyond the core plugin.
products:
  - Cross Cloud
release: "264"
---
# Build, Test, and Deploy Salesforce Apps in Codex (Beta)

Plugin support for Codex is Beta. Use Salesforce Development to work with your Salesforce DX project in Codex. Describe tasks in natural language to generate Apex, Flow, and metadata, then review changes before deploying to a selected org. Discover and approve specialized plugins when your task requires capabilities beyond the core plugin.

**Where:** This change applies to Salesforce Development 2.5.0 or later in Codex CLI. Use Codex CLI 0.145.0 or later on a POSIX host with Bash and Python 3.8 or later. Your coding agent must have access to your Salesforce DX project.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-264-0-0-production-enus/955932c5-3443-48ff-aa3e-90e2abd18fac/images/icon_note.png)

Note Salesforce Development plugin support for Codex is a pilot or beta service that is subject to the Beta Services Terms at [Agreements - Salesforce.com](https://www.salesforce.com/company/legal/) or a written Unified Pilot Agreement if executed by Customer, and applicable terms in the [Product Terms Directory](https://ptd.salesforce.com/). Use of this pilot or beta service is at the Customer’s sole discretion.

**Who:** Salesforce Developers. Direct access to the plugin requires Salesforce Foundations or an Agentforce license. Salesforce classifies plugin calls made through a coding agent as Builder usage and applies a billing exception.

**How:** Install Salesforce Development from the public Salesforce marketplace. Start a fresh Codex session, review the plugin hooks with `/hooks`, and select your project and development org. Ask for Salesforce workflows in plain language or select their command skills from the `$` skill list.

Review proposed file changes, metadata operations, and deployment targets before approving them. For a recommended companion plugin, review its source and capabilities, approve its installation, and start a fresh session before resuming your task. Each coding agent loads the components supported by the plugin's manifest.

For prerequisites and setup, see [Install the Salesforce Development Plugin](https://developer.salesforce.com/docs/platform/salesforce-skills-plugins/guide/install-salesforce-development). For examples, see [Build, Test, and Deploy with the Salesforce Development Plugin](https://developer.salesforce.com/docs/platform/salesforce-skills-plugins/guide/use-salesforce-development). For the complete release history, see the [Salesforce Development plugin changelog](https://github.com/forcedotcom/sf-skills/blob/main/plugins/builder/salesforce-development/CHANGELOG.md).