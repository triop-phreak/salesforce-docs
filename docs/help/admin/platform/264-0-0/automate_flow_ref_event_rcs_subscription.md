---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 56836761d538b8cc703709e399c6068939a9cdde13a39d4776289c3060e68933
title: RCS Subscription Automation Event
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/automate_flow_ref_event_rcs_subscription.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.automate_flow_ref_event_rcs_subscription.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5af27a799b67bb308b1b399dbce3e30eac416aa057dd65bfbdb95ba817a3a6a4
description: Run the automation event-triggered flow when an RCS subscription event is received.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# RCS Subscription Automation Event

Run the automation event-triggered flow when an RCS subscription event is received.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Required Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">This feature is available in Enterprise and Unlimited Editions with Marketing Cloud Growth or Advanced Edition.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: All Editions supported by Data 360. See Data 360 edition availability.</td></tr></tbody></table>

## Usage

Before you add an RCS Subscription event to your flow, configure it on the Consent tab in Marketing Cloud.

 
| Field | Description |
| --- | --- |
| **RCS Agent** | The RCS agent used for the RCS message. This RCS agent is configured in Unified Messaging Setup. |
| **Subscription Name** | Search for the RCS subscription event that triggers the flow. |