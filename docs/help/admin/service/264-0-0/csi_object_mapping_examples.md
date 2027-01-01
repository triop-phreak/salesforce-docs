---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f4a771ffda9532509123e0248468d4321d09e9152dac02bed40061f43853b308
title: Custom Data Lake Object Mapping Examples
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/csi_object_mapping_examples.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.csi_object_mapping_examples.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 201f0391665fcf1469a737724f90cd79e21a63d2b158a051d1f3a8e134b6be97
description: See examples of how to map fields from your custom object to the UserCustomObject for surveys.
products:
  - Service Cloud
  - Service Intelligence
release: "264"
---
# Custom Data Lake Object Mapping Examples

See examples of how to map fields from your custom object to the UserCustomObject for surveys.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Custom Channels available in: <strong>Enterprise</strong>,&nbsp;<strong>Unlimited</strong>, and&nbsp;<strong>Developer</strong>&nbsp;Editions with the Customer Signals Intelligence add-on</td></tr></tbody></table>

## Survey Example Data

   
| SURVEY INVITATION ID | SURVEY QUESTION ID | SURVEY RESPONSE | SURVEY NAME |
| --- | --- | --- | --- |
| ab123a | 1234c | 10 | Passenger Survey |

This data would then be mapped as:

 
| CUSTOM OBJECT FIELD | MAPPED FIELD |
| --- | --- |
| Survey Invitation | SessionId |
| Question | ThreadId |
| Survey Name | FeedbackCategory |
| CSAT Score | FeedbackRating |