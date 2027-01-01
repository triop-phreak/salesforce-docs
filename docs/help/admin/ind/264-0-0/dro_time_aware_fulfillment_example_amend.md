---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e012ac9b769bef20e53e94c9a26dde47ae85b5fb84b2cb73b42630d4706681ba
title: "Example: Mid-Year Amendment with Split Fulfillment Asset State Periods"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/dro_time_aware_fulfillment_example_amend.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.dro_time_aware_fulfillment_example_amend.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f2ca48e9ca90d902cfa6861a4dbc1c998dfaa8503bf0a250bbfb4f40ceff67fb
description: Let's see how Dynamic Revenue Orchestrator (DRO) uses time-awareness to split existing Fulfillment Asset State Period (FASP) records when a new contract starts mid-year, and how it derives No Change, Amend, and Renew actions for the overlapping timeline.
products:
  - Revenue Cloud
release: "264"
---
# Example: Mid-Year Amendment with Split Fulfillment Asset State Periods

Let's see how Dynamic Revenue Orchestrator (DRO) uses time-awareness to split existing Fulfillment Asset State Period (FASP) records when a new contract starts mid-year, and how it derives No Change, Amend, and Renew actions for the overlapping timeline.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

This example builds on the 3-year Agentforce for Sales ramp deal described in [Example: Add Action with Time-Awareness Turned On](https://help.salesforce.com/s/articleView?id=ind.dro_time_aware_fulfillment_example_add.htm&release=264.0.0&type=5 "Let's see how Dynamic Revenue Orchestrator (DRO) uses time-awareness to decompose a multi-year ramp deal into fulfillment order line items (FOLIs) and Fulfillment Asset State Period (FASP) records that align with each year's effective dates."). The account now adds Agentforce for Service in a second 3-year ramp deal that starts on June 1, 2026. Agentforce for Service decomposes into the same two shared technical products as Agentforce for Sales: Tenant and License Provisioning.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_example.png)

Example

The Agentforce for Service ramp specifies these quantities:

- Year 1: 50 licenses
- Year 2: 150 licenses
- Year 3: 250 licenses

Because the Agentforce for Service deal starts mid-Year 1 of the existing Agentforce for Sales contract, time-aware decomposition splits the Year 1 FASP timeline for the shared technical products into two segments: January 1 to May 31, and June 1 to December 31. The split generates six fulfillment order line items (FOLIs) for Tenant and six FOLIs for License Provisioning across the 3-year overlap.

![Three Order Line Items (OLIs) for Agentforce for Service each produce six fulfillment order line items (FOLIs) for Tenant and six FOLIs for License Provisioning a.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/dro/dro_advance_amendment_example2.png)

Time-awareness derives these actions from the overlap:

No Change

The Tenant technical product has account scope, so its quantity stays at 1 across all periods. Tenant doen't require new FASP values for the existing periods.

Amend

The License Provisioning technical product uses an aggregate quantity rule. Starting June 1, Agentforce for Service contributes 50 more License Provisioning, which aggregate with the existing Agentforce for Sales License Provisioning for the second half of Year 1. The Amend action updates the existing License Provisioning FASPs to reflect the new aggregated quantity.

Renew

The Renew action applies in two situations: to insert a new FASP between two existing FASPs when DRO splits the timeline, and to add a new FASP for the final term of the Agentforce for Service deal that extends into 2029.

DRO marks the baseline License Provisioning and Tenant FASPs as superseded and replaces them with the newly generated FASPs that reflect the split time periods and the derived actions.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_note.png)

Note This example doesn't demonstrate the Cancel action. Cancel applies when a FASP that existed before technical assetization no longer exists afterward, such as when a customer terminates a specific term of a subscription.