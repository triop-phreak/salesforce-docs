---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 148f1d96df767fb71073d7ce4c103803ea5aa149703f6135356b293a3f6d2f5a
title: Enroll Loyalty Members and Resolve Service Cases with AI Tools
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_loyalty_member_service.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_loyalty_member_service.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b0143c44d8bbce4364371e8d724858acce1f1ccb1e29b4fa4703bafaf383cae2
description: Your service representatives and marketing managers can enroll members through AI tools by using natural language prompts. Service representatives can also manage loyalty tiers, points, and vouchers. The tool creates and updates the corresponding records in Loyalty Management. Each request is processed independently, so resolving one member's case doesn't affect another member's records.
products:
  - Cross Cloud
release: "264"
---
# Enroll Loyalty Members and Resolve Service Cases with AI Tools

Your service representatives and marketing managers can enroll members through AI tools by using natural language prompts. Service representatives can also manage loyalty tiers, points, and vouchers. The tool creates and updates the corresponding records in Loyalty Management. Each request is processed independently, so resolving one member's case doesn't affect another member's records.

**Where:** This change applies to Loyalty Management in Enterprise, Performance, Unlimited, and Developer editions, and requires access to the Headless 360 MCP Server (Beta).

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-264-0-0-production-enus/955932c5-3443-48ff-aa3e-90e2abd18fac/images/icon_note.png)

Note Headless 360 MCP Server is a beta service that is subject to the Beta Services Terms at [Agreements - Salesforce.com](https://www.salesforce.com/company/legal/) or a written Unified Pilot Agreement if executed by Customer, and applicable terms in the [Product Terms Directory](https://ptd.salesforce.com/). Use of this beta service is at the Customer's sole discretion.

**Who:** To use this workflow, your service representatives and marketing managers need the Loyalty Management permission set.

**Why:** With this workflow, your service representatives can also:

- Upgrade loyalty tiers, issue points, and issue vouchers for service recovery
- View, cancel, and redeem vouchers
- Merge or deactivate members
- View point history and expiration, and adjust points

**How:** Connect your AI tool, such as Agentforce Vibes or Claude Code, to your org with Salesforce CLI and to the Headless 360 MCP Server (Beta). Make sure that your loyalty program, partners, and reward experiences are live, and that the AI tool is integrated into your active service console channel. Describe the request, and the tool completes the corresponding action in Loyalty Management. To enroll members in bulk, marketing managers and service representatives can also upload a spreadsheet containing member information.

#### See Also

- [_Developer Guide:_ Headless 360 MCP Server](https://developer.salesforce.com/docs/platform/hosted-mcp-servers/guide/headless-360-mcp.html)
- [Agentforce Vibes Overview](https://developer.salesforce.com/docs/platform/agentforcevibes/guide)
- [_Salesforce Help:_ Loyalty Service Excellence](https://help.salesforce.com/s/articleView?id=xcloud.loyalty_service_excellence.htm&type=5&language=en_US)