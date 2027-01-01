---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4fad638da37e61fee5035cbe0a14c392b4b3c8a1c6bb828a048eb5885dc90156
title: Sourcing Modes and Performance Tracking
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/it_srvcs_asset_mgmt_sourcing_modes.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.it_srvcs_asset_mgmt_sourcing_modes.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 912a056d433dfd42e18fb5541eee61e2d3683561b882564b9c955e0898d8cffb
description: When you manage hardware fulfillment, you can configure sourcing settings to evaluate nearby stock levels automatically or receive proactive recommendations. The Sourcing Agent creates fulfillment orders and product transfers in the background, eliminating manual review.
products:
  - Service Cloud
  - Agentforce IT Service
release: "264"
---
# Sourcing Modes and Performance Tracking

When you manage hardware fulfillment, you can configure sourcing settings to evaluate nearby stock levels automatically or receive proactive recommendations. The Sourcing Agent creates fulfillment orders and product transfers in the background, eliminating manual review.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with IT Service.</td></tr></tbody></table>

## Select a Sourcing Mode

- **Autonomous Sourcing**: Select this mode when inventory levels are reliable, transit routes are standardized, and you want a zero-touch fulfillment cycle for routine requests.
- **Recommendations-Only (Proactive Mode)**: Select this mode if stock distribution fluctuates unpredictably or if local warehouse teams manually sign off on destination constraints before inventory moves.

## Monitor Performance and Transparency

**Reasoning Logs**

To view why an autonomous location selection is made, go to the Work Notes or the centralized **Sourcing Agent Audit Logs** on the Service Request record. The logs show step-by-step details about the geographical boundaries and stock logic used by the reasoning engine.

**Success Metrics Dashboard**

Track systemic performance by opening the IT Asset Management (ITAM) Success Metrics Dashboard. Key performance indicators (KPIs) include:

- **Sourcing Completion Times**: The median duration from request approval to automated fulfillment order generation.
- **Recommendation Acceptance Rates**: The percentage of proactive recommendations successfully ran by fulfillers without manual overrides.