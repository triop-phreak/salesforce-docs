---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ee24e49f9e09f38aa3c889c75f07c0f6d40725a0d6b86d1065ed53b502a631a7
title: Equip Your AI Coding Agent with AI Skills
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_skills.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_skills.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5e548c7b5d01697fee57ab14ef2ac06a264d952febdf50457cb69fe473710f72
description: AI Skills give your AI coding agent expertise in areas like Lightning Web Components, Flow, and Apex, so it follows Salesforce patterns and best practices instead of providing generic coding guidance. Add the curated collection from the sf-skills repository to Claude Code, Codex, or another AI coding CLI. In Agentforce Vibes, AI Skills are installed, enabled, and updated for you automatically.
products:
  - Cross Cloud
release: "264"
---
# Equip Your AI Coding Agent with AI Skills

AI Skills give your AI coding agent expertise in areas like Lightning Web Components, Flow, and Apex, so it follows Salesforce patterns and best practices instead of providing generic coding guidance. Add the curated collection from the sf-skills repository to Claude Code, Codex, or another AI coding CLI. In Agentforce Vibes, AI Skills are installed, enabled, and updated for you automatically.

**Where:** This change applies to Agentforce Vibes and other tools that support AI Skills, including Claude Code and Codex.

**How:** For Claude Code, Codex CLI, or another compatible tool, run this command in a terminal: `npx skills add forcedotcom/sf-skills`.

For Agentforce Vibes, no installation is required. Agentforce Vibes installs, enables, and updates AI Skills automatically. You can manage them from the Skills page, under Toolkit, in Agentforce Vibes.

#### See Also

- [AI Skills and Plugin GitHub Repo](https://github.com/forcedotcom/sf-skills/tree/main)