---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: afcc3e741c07d1859f916635f172e51cd5e79444077c5a08b267bf84c17d2914
title: Create Consent Marketing Flow Element
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/flow_ref_elements_mktg_consent_request.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.flow_ref_elements_mktg_consent_request.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b2b0e20e7f42200bf476f84b13ee7eb82f22ebaab534cd3c7ea9864f899f77ce
description: The Create Consent and Consent Request action elements update the consent status for the contact point related to a unified individual in a flow. For a specific channel and communication subscription combination, you can set a contact point's consent status to Opt In or Opt Out.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Create Consent Marketing Flow Element

The Create Consent and Consent Request action elements update the consent status for the contact point related to a unified individual in a flow. For a specific channel and communication subscription combination, you can set a contact point's consent status to Opt In or Opt Out.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Marketing Cloud <strong>Growth</strong> or <strong>Advanced</strong> Edition</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: All editions supported by Data 360. See <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_dc_editions.htm&amp;language=en_US" target="_blank">Data 360 edition availability</a></td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/images/icon_note.png)

Note Consent Request is the supported core action in Automation Event-Triggered Flows (including Form-Triggered Flows) or On-Demand Flows. Create Consent is specifically used in Data Cloud-Triggered Flows. They are equivalent and have the same result.

## Set Input Values

Create an event-triggered, record-triggered, Data Cloud-triggered, or activation-triggered flow. Then, add the Create Consent action element in Flow Builder and configure the input values in the side panel.

 
| Input Parameter | Description |
| --- | --- |
| **Consent Status** | A consent status you want assign to the contact point that's related to a unified individual in the flow. |
| **Contact Point** | Contact information that's used to receive marketing communications for a channel, such as an email address or phone number. You can update multiple contact points with a single Create Consent action. |
| **Channel** | A type of marketing channel, such as email or SMS. Each contact point you include is related to one channel. |
| **Communication Subscription** | The type of marketing content the consent allows, such as a weekly newsletter. Each contact point you include is related to one communication subscription. It is a hard-coded value, so when moving a flow to another org, be sure to update the subscription value in the target org before activating the flow. |

## Usage

To automate consent updates, use the Create Consent action in any event-triggered, record-triggered, Data Cloud-triggered, or activation-triggered flow. For example, create a consent record when someone submits a form or updates their email address.