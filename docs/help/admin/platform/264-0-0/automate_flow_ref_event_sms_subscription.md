---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1f7162c71ecb5a2dc0b447b260906b8fc88e9b006be23c8b292da99fc5983c1a
title: SMS Subscription Automation Event
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/automate_flow_ref_event_sms_subscription.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.automate_flow_ref_event_sms_subscription.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 228d81194d1007e0da002b806532dba2dd21adfac741b0b9c90a6d12ed21bf97
description: Run the automation event-triggered flow when an SMS subscription event is received.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# SMS Subscription Automation Event

Run the automation event-triggered flow when an SMS subscription event is received.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">This feature is available in <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Marketing Cloud <strong>Growth</strong> or <strong>Advanced</strong> Edition.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>All Editions</strong> supported by Data 360. See <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_dc_editions.htm&amp;language=en_US" target="_blank">Data 360 edition availability</a>.</td></tr></tbody></table>

## Usage

Before you add an SMS Subscription event to your flow, configure it on the Consent tab in Marketing .

 
| Field | Description |
| --- | --- |
| **Sender Code** | The numeric code that identifies the sender of an SMS message. |
| **Subscription Name** | Search for the SMS subscription event that triggers the flow. |

#### See Also

- [Build Automation Event-Triggered Flows](https://help.salesforce.com/s/articleView?id=platform.automate_flow_build_create_automation_event_triggered_flow.htm&release=264.0.0&type=5 "Configure triggers to process records when events occur in integrated applications.")
- [Set Up SMS Messages in Marketing](https://help.salesforce.com/s/articleView?id=mktg.mktg_admin_setup_sms.htm&language=en_US)