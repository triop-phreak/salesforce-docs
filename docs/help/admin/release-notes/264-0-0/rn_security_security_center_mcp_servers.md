---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b8c28a4eb8a4239a2d9d833d2ccc4afcb3944681dae6303eee44cd094c21ab45
title: Monitor MCP Server Configurations in Security Center (Beta)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_security_security_center_mcp_servers.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_security_security_center_mcp_servers.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 14a901a45d86263dbd7ee64dfd933cb4d35e3e96530b67a167b2d81f05a87cbb
description: Security Center includes an MCP Servers metric for monitoring configured Model Context Protocol (MCP) servers across your organization's connected Salesforce tenants. MCP servers are external integrations that connect Salesforce AI agents to external tools and data sources. Use the metric to check risk scores, detect suspicious server URLs, and audit who configured each server and when.
products:
  - Cross Cloud
release: "264"
---
# Monitor MCP Server Configurations in Security Center (Beta)

Security Center includes an MCP Servers metric for monitoring configured Model Context Protocol (MCP) servers across your organization's connected Salesforce tenants. MCP servers are external integrations that connect Salesforce AI agents to external tools and data sources. Use the metric to check risk scores, detect suspicious server URLs, and audit who configured each server and when.

**Where:** This change applies to Lightning Experience in Enterprise, Unlimited, and Developer editions with the Security Center license.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-264-0-0-production-enus/955932c5-3443-48ff-aa3e-90e2abd18fac/images/icon_note.png)

Note

The MCP Servers metric is a pilot or beta service that is subject to the Beta Services Terms at [Agreements - Salesforce.com](https://www.salesforce.com/company/legal/agreements/) or a written Unified Pilot Agreement if executed by Customer, and applicable terms in the [Product Terms Directory](https://ptd.salesforce.com/). Use of this pilot or beta service is at the Customer's sole discretion.

**When:** This feature is available in mid-September 2026.

**Why:** The MCP Servers metric gives you a centralized view of every configured MCP server across your connected tenants.

- Check each server's risk score to determine which integrations need review.
- Look for suspicious server URLs to detect potential vulnerabilities.
- Audit server-related activity, such as who configured each MCP server and when.

**How:** Open Security Center from the App Launcher, expand the **Agentforce** list, and select the **MCP Servers** metric.

The metric's **Changes** view shows a 30-day trend chart of daily changes to MCP server configurations and a detail table identifying tenant, MCP server name, risk score, and more. Changes are tracked and displayed when servers are added, removed, or modified.

![Security Center Dashboard tab showing daily changes for five configured MCP servers](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-264-0-0-production-enus/955932c5-3443-48ff-aa3e-90e2abd18fac/salesforce_release_notes/images/rn_sc_mcp_servers_metric.png)

The metric's **All-Data** view shows all currently configured MCP servers organized by tenant and color-coded by risk score: Low, Medium, and High. Up and down arrows indicate changes, if any.

![Security Center MCP metric showing All Changes view for two tenants, with risk color-coded by tenant.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-264-0-0-production-enus/955932c5-3443-48ff-aa3e-90e2abd18fac/salesforce_release_notes/images/rn_sc_mcp_servers_metric_all_data.png)

Filter the list by field name, operator, and value to find specific servers or attributes, such as servers with high risk scores. Click the number in the **Tools** column for any server to view details about its included tools and related risk scores.

#### See Also

- [_Salesforce Help:_ Security Center Metrics](https://help.salesforce.com/s/articleView?id=xcloud.security_center_metrics_reference.htm&language=en_US&type=5)
- [_Salesforce Help:_ MCP Risk Score](https://help.salesforce.com/s/articleView?id=ai.agent_mcp_registration_manage_risk_score.htm&type=5&language=en_US)
- [_Salesforce Help:_ Monitor Configured MCP Servers in Security Center (Beta)](https://help.salesforce.com/s/articleView?id=xcloud.security_center_view_mcp_servers.htm&type=5&language=en_US)
- [Assess Security Risk Scores for Third-Party MCP Servers](https://help.salesforce.com/s/articleView?id=release-notes.rn_agentforce_aegis_risk_score.htm&release=262&type=5&language=en_US)