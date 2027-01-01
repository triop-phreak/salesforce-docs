---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5fac8695c4fa53bdc40c6db8d3adcf3b969a046c843486d6bc67c0ec75b4cb38
title: Number Statuses
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/afcc_sv_port_number_statuses.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.afcc_sv_port_number_statuses.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ceae6c26f8aa266299d7ef45c63e313e4957fe3d24953ac3f47e686789406a20
description: When you add numbers to be ported, Salesforce validates each number and shows its status. Learn what each status means.
products:
  - Service Cloud
  - Digital Engagement
release: "264"
---
# Number Statuses

When you add numbers to be ported, Salesforce validates each number and shows its status. Learn what each status means.

### Required Editions

This article applies to:

Salesforce Voice (Native Telephony)

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.voice_editions.htm&amp;type=5&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

  
| Status | What it Means | What to Do |
| --- | --- | --- |
| Ready | The number passed validation and is included in the port request. | Continue |
| Already in Your Org | The number is already available in your org. | Remove the number from the list of numbers you want to port. |
| Incorrect Number Type | The number doesn't match the number type you selected. For example, you entered a toll-free number with 10-Digit Long Code selected. | Remove the number. Then port it in a separate request with the correct number type selected. |
| Invalid Format | The number is not in the E.164 format. | Add the number in the E.164 format, for example, +14155550100. |
| Incorrect Country Code | The number doesn't match the country you selected. | Remove the number, or check that you selected the correct country. |
| Couldn't Validate Number | Salesforce couldn't validate the number, for example because the format is invalid. | Check the number's format and enter it again. If the issue continues, contact Salesforce Support. |
| Duplicate number | The number was already entered in this request. | Remove the duplicate. |
| Added to Another Org | The number is already in a different Salesforce org. | Release the number from the other org, or contact Salesforce Support. |
| Porting in Progress | The number is in the process of being ported. | The porting process has started and a porting specialist will be coordinating with you via email. |
| Failed | The number couldn’t be ported. | Reach out to Salesforce by replying to the email notification that you got informing you of the failure. |