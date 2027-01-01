---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 269d580600fe8067a0f90b931b04ffb901b57096666131fb9b16d4550de593de
title: ApexGuru Skills
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/apexguru_skills.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.apexguru_skills.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 76ed39233757063b7f6b368d5a8fe4e3652e013331b175524d86347f4ef8ee66
description: Run Apex performance scans directly from Agentforce Vibes and other agentic surfaces without switching to the Salesforce UI.
products:
  - Cross Cloud
release: "264"
---
# ApexGuru Skills

Run Apex performance scans directly from Agentforce Vibes and other agentic surfaces without switching to the Salesforce UI.

Authenticate your org before running a scan: `sf org login web`.

ApexGuru Skills integrates ApexGuru into the [sf-skills](https://github.com/forcedotcom/sf-skills) framework. Use the `dx-apexguru-scan` skill to request an Apex performance scan in plain English from Agentforce Vibes and other compatible agentic surfaces.

If your org is onboarded to ApexGuru (Production or Full Copy Sandbox), findings include real production runtime metrics. Otherwise, the skill returns static analysis only.

1. Install the ApexGuru skill: `npx skills add forcedotcom/sf-skills`.
2. Ask your agent to scan your project. For example: Run an ApexGuru scan or Run Apex performance scan.