---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1deec829ff8e5d96d0567d9819bcd6899f8808cfb2a57fb6a76074d99b5dbfc6
title: Select the Default Scheduling Policy in Workforce Scheduling
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/wfs_policies_manage_select_default.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.wfs_policies_manage_select_default.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3a7ad66e8468a858c7cbcffec1cd965c48535ff061ec20c0373d88c0a40ad460
description: Set the org-wide default scheduling policy that Workforce Scheduling uses when scheduling appointments. When field, or both field and on-site scheduling is enabled, Cost Optimized is the default policy.
products:
  - Public Sector
  - Service Cloud
release: "264"
---
# Select the Default Scheduling Policy in Workforce Scheduling

Set the org-wide default scheduling policy that Workforce Scheduling uses when scheduling appointments. When field, or both field and on-site scheduling is enabled, Cost Optimized is the default policy.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

1. From Setup, in the Quick Find box, enter Workforce Scheduling, and then select **Workforce Scheduling**.
2. Under **Scheduling and Optimization**, select **Appointment Scheduling Logic**, and then select **Scheduling Policies**.
3. Select the default policy for manual status changes made on a Service Appointment record page.
4. Select the default policy used when scheduling a new appointment or changing a time slot from the scheduling flow or [Appointment Booking API](https://developer.salesforce.com/docs/platform/connect-rest-api/references/connect-rest-api-core#tag/Workforce-Scheduling-Resources).