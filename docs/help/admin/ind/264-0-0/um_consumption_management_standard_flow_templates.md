---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 90724fd6b9c0c3d2857a3563f45e602c18260ef5dcf8d435670e11276a50e287
title: Consumption Management Flows
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/um_consumption_management_standard_flow_templates.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.um_consumption_management_standard_flow_templates.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bf1ec5ffcd57d8aedfb2ded43819826162cfdc2d62666315be73bd504b61029f
description: To process consumption data and generate invoice-ready summaries, the consumption management process uses schedule-triggered flows.
products:
  - Revenue Cloud
release: "264"
---
# Consumption Management Flows

To process consumption data and generate invoice-ready summaries, the consumption management process uses schedule-triggered flows.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;type=5&amp;language=en_US" target="_blank">the Revenue Cloud Billing license</a></td></tr></tbody></table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_important.png)

Important Before you schedule the flows, change the default context in which the flows run to System Context without Sharing. See [Change the Flow Run Context](https://help.salesforce.com/s/articleView?id=platform.flow_distribute_system_mode.htm&type=5&language=en_US).

To process consumption data, save each flow as a new flow and schedule it based on your organization’s needs. Schedule the Entitlement Refresh flow to run before the Orchestrate Usage Management flow. See [Schedule-Triggered Flows](https://help.salesforce.com/s/articleView?id=platform.flow_considerations_trigger_schedule.htm&type=5&language=en_US).

- Schedule Entitlement Refresh flow—runs the entitlement refresh batch job at the scheduled date and time.
- Call Entitlement Refresh Service—calls the Refresh Usage Entitlement Bucket invocable action to refresh usage entitlements.
- Orchestrate Usage Management flow—processes consumption data and creates invoice-ready summaries by using these subflows.
    - Generate Usage Summary flow—creates zero-value summaries and updates usage summaries by aggregating transaction journal records.
    - Generate Usage Ratable Summary flow—processes drawdowns, applies the net unit rate retrieved by using the rating request, and updates the usage ratable summary and the asset-related wallets.
    - Generate Liable Summary—summarizes the consumption overages in the usage summary and usage ratable summary.