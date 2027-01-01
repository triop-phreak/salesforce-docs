---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: df5b3f6c25f11b2592be3d4490cbd0f663ea374ea06ae7c149bd9d24cbb1df6c
title: IT Service AI Usage and Metering
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/it_srvcs_agentfrce_ai_usage_billing.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.it_srvcs_agentfrce_ai_usage_billing.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 62b87b83c515c37299b276038d98d45c306e0f07e06e3f15ccbd6ab40e7ccb2d
description: Determine whether IT Service AI actions and MuleSoft for flow integrations consume credits. Metering depends on the product, assigned permissions, execution context, and whether an AI action is predefined, cloned, or custom.
products:
  - Service Cloud
  - Agentforce IT Service
release: "264"
---
# IT Service AI Usage and Metering

Determine whether IT Service AI actions and MuleSoft for flow integrations consume credits. Metering depends on the product, assigned permissions, execution context, and whether an AI action is predefined, cloned, or custom.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with IT Service.</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-it_service-264-0-0-production-enus/71b6bfa7-7ab2-466a-81d4-2ba6d2f82bb0/images/icon_note.png)

Note To monitor your metered usage access your org’s [About Digital Wallet](https://help.salesforce.com/s/articleView?id=sf.wallet_about.htm&language=en_US&type=5).

- **[Assign Permission Set Licenses for Unmetered IT Service AI Usage](https://help.salesforce.com/s/articleView?id=service.it_srvcs_assgn_permsets_unmetered_it_srvc_usage.htm&release=264.0.0&type=5)**  
    Assign the unmetered usage permission set licenses that matches a user’s product and role so that eligible IT Service AI actions or MuleSoft for flow integrations don’t consume the applicable credits.
- **[IT Service AI Actions Metering](https://help.salesforce.com/s/articleView?id=service.it_srvcs_agentforce_it_srvc_metering.htm&release=264.0.0&type=5)**  
    IT Service AI actions consume credits based on assigned permissions, execution context, and action type. Eligible actions running in a user context are unmetered through assigned permission set licenses. Actions running in a system context, including proactive assistant actions, are non-billable and automatically excluded from metering.
- **[IT Service MuleSoft for Flow Integration Metering](https://help.salesforce.com/s/articleView?id=service.it_srvcs_mulesoft_flow_metering.htm&release=264.0.0&type=5)**  
    Determine whether an IT service flow integration consumes MuleSoft automation credits by checking the flow type and the applicable user’s unmetered usage license. All MuleSoft for flow connectors are eligible, so you don’t need to select connectors from an allowlist.