---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2f62a605bd4fdd3c5d12623e75a5bf84fbf615baf22a04bd02dfc51774d842e0
title: Post Order Marketing Campaign Engagement Automation Event
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/automate_flow_ref_event_post_order_marketing_campaign_engagement.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.automate_flow_ref_event_post_order_marketing_campaign_engagement.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 130ea631ca385cdb859a6870b0ab7b378bcc5e839ee36e43ec4310112ae12efa
description: Run the automation event-triggered flow when a promotion notification business event is received.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Post Order Marketing Campaign Engagement Automation Event

Run the automation event-triggered flow when a promotion notification business event is received.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Marketing Cloud <strong>Advanced</strong> Edition</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>All Editions</strong> supported by Data 360. See <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_dc_editions.htm&amp;language=en_US" target="_blank">Data 360 edition availability</a>.</td></tr></tbody></table>

## Specify Input Values

 
| Field | Description |
| --- | --- |
| **Organization ID** | The ID of the B2C Commerce instance associated with the campaign. |
| **Site ID** | The name of the B2C Commerce site associated with the campaign. |
| **Campaign ID** | The ID of the B2C Commerce campaign. |

## Store Output Values

 
| Field | Description |
| --- | --- |
| **Campaign Description** | The description of the B2C Commerce campaign. |
| **Recipient Email** | The email address of the shopper. |
| **Coupon Code** | The coupon code associated with the B2C Commerce campaign. |
| **Email Header Content** | The HTML content of the email header. |
| **Email Footer Content** | The HTML content of the email footer. |
| **Individual ID** | The ID of the individual. |

#### See Also

- [Build Automation Event-Triggered Flows](https://help.salesforce.com/s/articleView?id=platform.automate_flow_build_create_automation_event_triggered_flow.htm&release=264.0.0&type=5 "Configure triggers to process records when events occur in integrated applications.")