---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6aa8e1536b443630aa10ef90bc9980d20dc648596c0a63cc633a063509fad794
title: Manage the Full Lifecycle of Your Sandboxes with AI Skills
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_sandboxes_ai_skills.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_sandboxes_ai_skills.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 701d81fe8b3955c09fd8898eb51f781e1148c6442c8c7e7f8c6043274657ce97
description: Use AI Skills to manage your sandboxes directly from your AI coding client. AI Skills are packaged instruction sets that give AI coding clients specialized knowledge for building on the Salesforce platform. When you describe what you want in natural language, three skills help you create, refresh, and activate sandboxes, and generate and apply post-copy configuration files.
products:
  - Cross Cloud
release: "264"
---
# Manage the Full Lifecycle of Your Sandboxes with AI Skills

Use AI Skills to manage your sandboxes directly from your AI coding client. AI Skills are packaged instruction sets that give AI coding clients specialized knowledge for building on the Salesforce platform. When you describe what you want in natural language, three skills help you create, refresh, and activate sandboxes, and generate and apply post-copy configuration files.

**Where:** This change applies to Salesforce sandboxes, which are available in Professional, Enterprise, Performance, Unlimited, and Database.com editions.

**Why:** Three AI Skills are available for sandboxes:

- [platform-sandbox-configure](https://github.com/forcedotcom/sf-skills/blob/main/skills/platform-sandbox-configure): List all sandboxes, get the details for a specific sandbox by name or ID, and create a sandbox. Refresh an existing sandbox with the latest production metadata and data, activate a sandbox after a refresh completes, discard a completed refresh, and verify whether an activation or deletion is complete. Check how many licenses are available or used by license type.
- [automation-sandbox-post-copy-config-generate](https://github.com/forcedotcom/sf-skills/tree/main/skills/automation-sandbox-post-copy-config-generate): Generate a sandbox configuration JSON file from a document that describes your organization’s settings for a newly created or refreshed sandbox. The settings in scope are the outbound messages to external endpoints and the remote site settings.
- [automation-sandbox-post-copy-configure](https://github.com/forcedotcom/sf-skills/tree/main/skills/automation-sandbox-post-copy-configure): Apply the configuration JSON file created with the automation-sandbox-post-copy-config-generate skill to a newly created or refreshed sandbox.

**How:** AI Skills are available from the [forcedotcom/sf-skills repository](https://github.com/forcedotcom/sf-skills) on GitHub. Add the skills to your AI coding client, and then describe your task in natural language. For example, to check a sandbox, write a request like “What's the status of ExampleSandbox?”

#### See Also

- [_Salesforce Help_: Salesforce AI Skills for Sandboxes](https://help.salesforce.com/s/articleView?id=platform.data_sandbox_ai_skills.htm&language=en_US)
- [_Salesforce Development Plugin Guide_: AI Skills](https://developer.salesforce.com/docs/platform/salesforce-skills-plugins/guide/overview.html)