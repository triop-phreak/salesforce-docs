---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 05275d36928434e73832a3715603493455134dcb0182c532b721030c18636da7
title: Assign Permission Set Licenses for Unmetered IT Service AI Usage
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/it_srvcs_assgn_permsets_unmetered_it_srvc_usage.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.it_srvcs_assgn_permsets_unmetered_it_srvc_usage.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e6af49e94076f96183826ed7e91ec8322db55fd29e5fe16cb517436831b5ef63
description: Assign the unmetered usage permission set licenses that matches a user’s product and role so that eligible IT Service AI actions or MuleSoft for flow integrations don’t consume the applicable credits.
products:
  - Service Cloud
  - Agentforce IT Service
release: "264"
---
# Assign Permission Set Licenses for Unmetered IT Service AI Usage

Assign the unmetered usage permission set licenses that matches a user’s product and role so that eligible IT Service AI actions or MuleSoft for flow integrations don’t consume the applicable credits.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with IT Service.</td></tr></tbody></table>

Before assigning a license, identify which license the user needs.

  
| User | Permission set license to assign | Usage covered in this topic set |
| --- | --- | --- |
| Employee on the AI Agent for Employees license | Unmetered AI Usage for Employees | Eligible out-of-the-box employee AI actions, MuleSoft automation usage, and applicable IT service flow integrations. Assign this license to UEL users. |
| Fulfiller on the IT Service Desk – Unlimited Edition license | Unmetered Base AI Usage for Service Desk | Eligible out-of-the-box Service Desk AI actions, MuleSoft automation usage, and applicable fulfillment or approval flow integrations. |

The global unmetering permission set license is separate from these IT service-specific licenses. It covers applicable out-of-the-box Agentforce for IT Service actions and flex credit usage for AI Agents for IT teams. To assign permission set licenses to users, see [Configure User Permissions for Unmetered Licenses](https://help.salesforce.com/s/articleView?id=ai.generative_ai_usage_unmetered_considerations.htm&type=5&language=en_US).