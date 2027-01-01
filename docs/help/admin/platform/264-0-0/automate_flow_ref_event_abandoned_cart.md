---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 69a4f8e3b72bc11abb2a0940f5d71453aa3631c90b8970ebb7b67fccc7dc25ee
title: Abandoned Cart Automation Event
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/automate_flow_ref_event_abandoned_cart.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.automate_flow_ref_event_abandoned_cart.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e2d3ce3566894e4e7c31707b5606ab0a841be7711b98e04acb45c8508b7bcdef
description: Run the automation event-triggered flow when an abandoned cart event is received.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Abandoned Cart Automation Event

Run the automation event-triggered flow when an abandoned cart event is received.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Marketing Cloud <strong>Advanced</strong> Edition</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>All Editions</strong> supported by Data 360. See <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_dc_editions.htm&amp;language=en_US" target="_blank">Data 360 edition availability</a>.</td></tr></tbody></table>

## Specify Input Values

 
| Field | Description |
| --- | --- |
| **Web Store ID** | The ID of the web store associated with the abandoned cart. |

## Store Output Values

 
| Field | Description |
| --- | --- |
| **Recipient Email** | The email address of the shopper associated with the abandoned cart. |
| **Cart URL** | The URL of the abandoned cart. |
| **Web Store URL** | ​​The URL of the web store. |
| **Web Store Name** | ​​The name of the web store. |

#### See Also

- [Build Automation Event-Triggered Flows](https://help.salesforce.com/s/articleView?id=platform.automate_flow_build_create_automation_event_triggered_flow.htm&release=264.0.0&type=5 "Configure triggers to process records when events occur in integrated applications.")