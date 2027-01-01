---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f3ca7e32822432eec1e38bc5d9180f8de9a03cae33804b2fce72a1114b084ab5
title: Enrich Agent Context with Real-Time Data Graphs in the UI
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_cdp_2026_summer_additional_dg_for_context_enrich.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_cdp_2026_summer_additional_dg_for_context_enrich.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5a6ba4b013902578bc6adb791e26ef5d62643065172233f31356c1d7ebcd2a3b
description: Give your agents cases, orders, opportunities, and other structured data in their context without writing code. When you register or edit an agent in Agent Context Engine (ACE), select up to two real-time data graphs on the agent setup page, one for customer data and one for employee data. Previously, you could add data graphs only through the API when you registered an agent.
products:
  - Cross Cloud
release: "264"
---
# Enrich Agent Context with Real-Time Data Graphs in the UI

Give your agents cases, orders, opportunities, and other structured data in their context without writing code. When you register or edit an agent in Agent Context Engine (ACE), select up to two real-time data graphs on the agent setup page, one for customer data and one for employee data. Previously, you could add data graphs only through the API when you registered an agent.

**Where:** This change applies to Data Cloud Developer, Enterprise, Performance, and Unlimited editions. Not available in Government Cloud.

**When:** This feature is available on a rolling basis starting in October 2026.

**How:** In Data 360, under **Agent Configuration**, click **Configure Agent** or edit an existing agent, and expand **Additional Context Data Sources**. For customer data, select a data graph rooted in Individual or Unified Individual from External User Real-Time Data Graph. For employee data, select a data graph rooted in User from Employee Real-Time Data Graph. Each dropdown lists the real-time data graphs deployed in the agent's data space.

#### See Also

- [_Salesforce Developers_: Additional Real-Time Data Graphs for GetContext](https://developer.salesforce.com/docs/data/agentic-memory-context/guide/agentic-memory-rtdg-getcontext.html)