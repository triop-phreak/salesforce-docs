---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 723c5ff0a272eefb5f3e71fe98dbf9939826303430ba3d5f9bb48feeb58a5576
title: See Delegated Agents' CLT Responses in Agentforce Coworker
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_agentforce_coworker_clt_hxl_delegation.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_agentforce_coworker_clt_hxl_delegation.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 14b05549e628e32af4374058a60b13f6b252898f83d0dfeb965c38d15a5a6fd0
description: Some Agentforce agents are built to return a custom Lightning type (CLT) response, such as a card, badge, button, table, or chart, instead of plain text, including agents built with Headless Experience Layer (HXL) widgets. Previously, Agentforce Coworker converted these CLT/HXL responses to markdown during delegation. Now, it passes the CLT response through unchanged. If a delegated agent isn't built to return a CLT or HXL response, you still see a markdown summary. Agentforce Coworker's own answers always use markdown.
products:
  - Cross Cloud
release: "264"
---
# See Delegated Agents' CLT Responses in Agentforce Coworker

Some Agentforce agents are built to return a custom Lightning type (CLT) response, such as a card, badge, button, table, or chart, instead of plain text, including agents built with Headless Experience Layer (HXL) widgets. Previously, Agentforce Coworker converted these CLT/HXL responses to markdown during delegation. Now, it passes the CLT response through unchanged. If a delegated agent isn't built to return a CLT or HXL response, you still see a markdown summary. Agentforce Coworker's own answers always use markdown.

**When:** This feature is available starting the week of September 28, 2026.

**Where:** This change applies to Lightning Experience in Enterprise, Unlimited, and Agentforce 1 editions.

**How:** No setup needed. When Agentforce Coworker delegates to an agent that returns a CLT or HXL widget, you see that agent's CLT response directly instead of a markdown summary. Otherwise, you see a markdown summary as before. To learn more, see [Search Agent and Agent Delegation in Agentforce Coworker](https://developer.salesforce.com/docs/data/agentforce-coworker/guide/agentforce-coworker-customize-delegate-agent.html).

#### See Also

- [_Salesforce Developers_: Search Agent and Agent Delegation in Agentforce Coworker](https://developer.salesforce.com/docs/data/agentforce-coworker/guide/agentforce-coworker-customize-delegate-agent.html)