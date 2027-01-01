---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cc5fbff8c5628fa7128e29601753f05e32e2169415d7206af592e53b3a11dad7
title: Threats & Access Analytics
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/real_time_em_elo_threats_access_dashboards.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.real_time_em_elo_threats_access_dashboards.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 044471ea73670983025ef5013581ff317d717be32a640ee162dd2e80bcbcab2e
description: This analytics dashboard monitors for threats, such as session hijacking, credential stuffing, high-risk activities, data exfiltration, and authentication patterns. Highlighting these risks and activities allows users to respond quickly to threat incidents and simplify compliance audits.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Threats & Access Analytics

This analytics dashboard monitors for threats, such as session hijacking, credential stuffing, high-risk activities, data exfiltration, and authentication patterns. Highlighting these risks and activities allows users to respond quickly to threat incidents and simplify compliance audits.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic (not available in all orgs), and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Requires Salesforce Shield or Salesforce Event Monitoring add-on subscriptions.</td></tr></tbody></table>

- **High Risk Activities:** These activities include insufficient access events, anonymous Apex code, deactivated used logins, and triggered transaction security policies.
- **Data Exfiltration:** Monitor API calls, report exports, and file downloads.
- **User Auditing:** Audit user activities with timeframe and ID filters for quick incident responses and critical scope assessments.

![Threats & Access Dashboard](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/setup/images/elo_threats_access_dashboard.png)