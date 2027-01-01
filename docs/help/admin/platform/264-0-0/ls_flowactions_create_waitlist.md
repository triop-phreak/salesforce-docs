---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d24c2c410829cc9eeacff8f2758ddd8a2b9e951a59802706b776805d1395fa06
title: "Flow Action: Create Waitlist"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/ls_flowactions_create_waitlist.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.ls_flowactions_create_waitlist.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 301d8eb7798cba4ef895c09ff34b9867a6b413a268dbb156866e4f502501c879
description: Use the Create Waitlist action to create waitlists.
products:
  - Scheduler
  - Salesforce Platform
release: "264"
---
# Flow Action: Create Waitlist

Use the Create Waitlist action to create waitlists.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

  
| Input Value | Description | Data Type |
| --- | --- | --- |
| Waitlist Name | The name of the waitlist to create. | String |
| Waitlist Description | Optional. The description of the waitlist to be created. | String |
| Service Territory ID | The ID of the service territory to associate with the new waitlist. | String |
| Work Type IDs | A comma-delimited list of work type IDs to associate with the new waitlist that specifies waitlist appointment topics. | String |
| Service Resource IDs | A comma-delimited list of service resource IDs to associate with the new waitlist that specifies the employees who are available to meet with drop-in customers. | String |

  
| Output Value | Description | Data Type |
| --- | --- | --- |
| Waitlist ID | The ID of the new waitlist. | String |
| Error Message | Error message that’s generated when saving an appointment. | String |