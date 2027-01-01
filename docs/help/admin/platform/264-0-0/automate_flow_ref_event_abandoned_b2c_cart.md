---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 22b38b948aee255d309af53714b1a8ca307f1d083270b4952d53c3a0766d0226
title: Abandoned B2C Cart Automation Event
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/automate_flow_ref_event_abandoned_b2c_cart.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.automate_flow_ref_event_abandoned_b2c_cart.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 626daabeb02308273d87510668d729ce739a8a91002f526a0657430df19e16cd
description: Run the automation event-triggered flow when an abandoned B2C cart event is received.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Abandoned B2C Cart Automation Event

Run the automation event-triggered flow when an abandoned B2C cart event is received.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Marketing Cloud <strong>Advanced</strong> Edition</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>All Editions</strong> supported by Data 360. See <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_dc_editions.htm&amp;language=en_US" target="_blank">Data 360 edition availability</a>.</td></tr></tbody></table>

## Specify Input Values

 
| Field | Description |
| --- | --- |
| **Organization ID** | The ID of the B2C Commerce instance associated with the abandoned cart. |
| **Site ID** | The name of the B2C Commerce site associated with the abandoned cart. |

## Store Output Values

 
| Field | Description |
| --- | --- |
| **Organization ID** | The ID of the B2C Commerce instance associated with the abandoned cart. |
| **Site ID** | The name of the B2C Commerce site associated with the abandoned cart. |
| **Recipient Email** | The email address of the shopper associated with the abandoned cart. |
| **Cart ID** | The ID of the abandoned cart. |

#### See Also

- [Build Automation Event-Triggered Flows](https://help.salesforce.com/s/articleView?id=platform.automate_flow_build_create_automation_event_triggered_flow.htm&release=264.0.0&type=5 "Configure triggers to process records when events occur in integrated applications.")