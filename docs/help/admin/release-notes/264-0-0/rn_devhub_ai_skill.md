---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a858e22cb66bc9fe013b0ea9ac3205a791267f44f455137f8df8d4905b0c0c0c
title: Manage Dev Hub from Your Coding Client with an AI Skill
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_devhub_ai_skill.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_devhub_ai_skill.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8cb17ce4f4e1019ccd5c6473a86ed346c998d26163051da7970810105b51b2b2
description: Use the new dx-org-devhub-configure AI Skill to enable and manage your Dev Hub directly from your AI coding client by using natural-language prompts.
products:
  - Cross Cloud
release: "264"
---
# Manage Dev Hub from Your Coding Client with an AI Skill

Use the new dx-org-devhub-configure AI Skill to enable and manage your Dev Hub directly from your AI coding client by using natural-language prompts.

**Where:** This change applies to Dev Hub, which is available in Developer, Enterprise, Performance, and Unlimited editions.

**Why:** With the [dx-org-devhub-configure](https://github.com/forcedotcom/sf-skills/tree/main/skills/dx-org-devhub-configure) skill, you can:

- Enable Dev Hub on a Salesforce org to create scratch orgs, second-generation managed packages (2GP), or unlocked packages.
- Check whether Dev Hub is already enabled on an org.
- View how many scratch orgs a Dev Hub can create.
- Configure your Dev Hub preferences, such as enabling 2GP, unlocked packages, org shape exports, or scratch org snapshots.
- List the active scratch orgs created from a Dev Hub.

**How:** AI Skills are available from the [forcedotcom/sf-skills repository](https://github.com/forcedotcom/sf-skills) on GitHub. Add the skill to your AI coding client, and then describe your task in natural language. For example, to enable Dev Hub on an org, write a request like “Enable Dev Hub.”

#### See Also

- [_Salesforce DX Developer Guide_: Salesforce AI Skill for Dev Hub](https://developer.salesforce.com/docs/atlas.en-us.sfdx_dev.meta/sfdx_dev/sfdx_devhub_ai_skill.htm)
- [_Salesforce Development Plugin Guide_: AI Skills](https://developer.salesforce.com/docs/platform/salesforce-skills-plugins/guide/overview.html)