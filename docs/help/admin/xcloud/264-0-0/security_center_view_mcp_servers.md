---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 97c51631a1737585ec7d832105cc1672cfd1a4394b04b49f4652d4992ffab020
title: Monitor Configured MCP Servers in Security Center (Beta)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/security_center_view_mcp_servers.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.security_center_view_mcp_servers.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6cf2a5af3e3b01f267c9a80fdc1c6b4c01cc6296ffbd6cc1f8a1d2730d456aed
description: Monitor Model Context Protocol (MCP) servers configured across your organization's connected Salesforce tenants. Check risk scores, detect suspicious server URLs, and audit server-related activity, all from Security Center.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Monitor Configured MCP Servers in Security Center (Beta)

Monitor Model Context Protocol (MCP) servers configured across your organization's connected Salesforce tenants. Check risk scores, detect suspicious server URLs, and audit server-related activity, all from Security Center.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with the Security Center add-on license.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available for free in: <strong>Developer</strong> Edition</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_note.png)

Note The MCP Servers metric is a pilot or beta service that is subject to the Beta Services Terms at Agreements - Salesforce.com or a written Unified Pilot Agreement if executed by Customer, and applicable terms in the Product Terms Directory. Use of this pilot or beta service is at the Customer's sole discretion.

 
| User Permissions Needed |   |
| --- | --- |
| To view Security Center pages: | View Security Center Pages |
| To create and edit security policies: | Manage Security Center |

1. From the App Launcher, find and select Security Center.
2. Expand the Agentforce metrics list and click **MCP Servers**.
3. In the **Changes** view, review the 30-day, multitenant trend chart and detail table. Identify changes to MCP server configurations organized by date, including servers added, removed, or modified, along with related risk scores.
    
    ![Security Center Dashboard tab showing daily changes for five configured MCP servers](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/setup/images/sc_mcp_servers_metric.png)
4. Click **All-Data** to see all tenants with currently configured MCP servers on a color-coded chart that shows you the tenant's MCP risk at a glance.
    
    ![Security Center MCP metric showing All Changes view for two tenants, with risk color-coded by tenant.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/setup/images/sc_mcp_servers_metric_all_data.png)
5. From each view, filter the detailed list by field name, operator, or value to find specific servers or attributes, such as high risk scores.
6. To view the number of tools a server includes, check the Tools column. To view tool details, including associated risk scores, click the number in the Tools column.
    
    ![MCP server's tools popup showing two tools, one low risk and one high risk.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/setup/images/sc_mcp_servers_metric_tools_popup.png)