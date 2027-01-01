---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 43d016e110b5c1d978c62276e77f8ce5ad86830de0a8ef72c0913f007fe785ce
title: Set Up Send Time Attributes
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/um_set_up_send_time_attributes.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.um_set_up_send_time_attributes.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4b267b495241dbb75b22299ed27a33be396eed264458da5a1ea155deb2657768
description: Send time attributes are custom data identifiers that you use to track and review your message sends. Use these attributes to audit a past send, confirm that the required information was delivered, and measure campaign performance.
products:
  - Marketing
  - Service Cloud
  - Digital Engagement
release: "264"
---
# Set Up Send Time Attributes

Send time attributes are custom data identifiers that you use to track and review your message sends. Use these attributes to audit a past send, confirm that the required information was delivered, and measure campaign performance.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <span>Lightning Experience</span></td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Unfied Messaging for Email and SMS is available in: <span>Salesforce <strong class="uicontrol">Enterprise</strong> and <strong class="uicontrol">Unlimited</strong> Editions for Service Cloud AND Enterprise and Unlimited Editions with Marketing Cloud Next <strong class="uicontrol">Growth</strong> and <strong class="uicontrol">Advanced</strong> Editions</span></td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Unified Messaging for WhatsApp is available in: <span><strong class="uicontrol">Enterprise</strong>&nbsp;and&nbsp;<strong class="uicontrol">Unlimited</strong> Editions for Marketing Cloud Engagement <strong class="uicontrol">Growth</strong> and <strong class="uicontrol">Advanced</strong> Editions</span></td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Not supported in <span>Government Cloud Plus</span></td></tr></tbody></table>

An admin defines a send time attribute and a data type. If business units are configured, the admin assigns the attribute to a business unit or all business units. A marketer maps the attribute to a field in a data source. At send time, Marketing Cloud Next retrieves the attribute value from the data source and stores this value with the send.

## Use Cases

Use a send time attribute when the send must be traceable to a specific record or offer.

 
| use case | Attribute value |
| --- | --- |
| An insurance company associates a policy number with each message and reviews communications for that policy. | Policy number |
| An airline associates a flight number with gate-change notifications and identifies passengers who need another contact method. | Flight number |
| A financial services or telecommunications company exports send results with account numbers to verify delivery of required communications. | Account number |
| A marketing team compares engagement for a promotion or confirms that campaign messages included the correct coupon code. | Coupon code |