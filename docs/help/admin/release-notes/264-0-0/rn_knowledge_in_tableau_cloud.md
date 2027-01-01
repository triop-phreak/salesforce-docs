---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e924c75a2d2690727c5bfb57e2693c01749b78fa11c7b1c3a4ee77bdb84a75d2
title: Ground Agents in Your Business Context with Tableau Knowledge in Tableau Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_knowledge_in_tableau_cloud.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_knowledge_in_tableau_cloud.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6f4266e1a5c95cedcc4dd378f7da9dd226d9803c9fe728d73f91dec43e17e171
description: Help connected AI agents give answers that reflect how your organization uses its Tableau Cloud data. Tableau Knowledge automatically builds a knowledge graph that shows how the assets you select relate to one another. To interpret questions, agents draw on relevant assets, their metadata and relationships, and business preferences that capture your organization’s definitions and rules.
products:
  - Cross Cloud
release: "264"
---
# Ground Agents in Your Business Context with Tableau Knowledge in Tableau Cloud

Help connected AI agents give answers that reflect how your organization uses its Tableau Cloud data. Tableau Knowledge automatically builds a knowledge graph that shows how the assets you select relate to one another. To interpret questions, agents draw on relevant assets, their metadata and relationships, and business preferences that capture your organization’s definitions and rules.

**Where:** This change applies to Tableau Cloud.

**Who:** Users with the Site Administrator Creator, Site Administrator Explorer, or Creator site role create and manage knowledge graphs. Users with the Explorer or Viewer site role query graphs. Tableau Cloud access controls determine which assets users see.

**How:** Your Tableau Cloud site admin connects your Salesforce org to your site and turns on Tableau Knowledge in Settings. To build a knowledge graph, select workbooks and published data sources. The graph can also include related assets such as dashboards, sheets, and embedded data sources. Add business preferences to explain your organization’s terminology and rules. To let compatible external AI agents retrieve context from the graph, set up Tableau MCP.

#### See Also

- [_Tableau Help_: About Tableau Knowledge](https://help.tableau.com/current/online/en-us/tableau_knowledge_about.htm)
- [_Tableau Help_: Get Started with Tableau Knowledge](https://help.tableau.com/current/online/en-us/tableau_knowledge_start.htm)