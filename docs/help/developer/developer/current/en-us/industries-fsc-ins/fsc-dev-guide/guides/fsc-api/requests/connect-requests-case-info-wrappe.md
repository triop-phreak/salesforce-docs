---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1be491ce98f0f0d47a4a751fe1613109fbec0546599bde927eff201eb352033f
title: Case Info Wrapper
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/requests/connect-requests-case-info-wrappe.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-requests-case-info-wrappe.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4e45e4d6d8892e26565ad9799b890d78f16711430f6acd98000a11b7738254c1
products:
  - Financial Services
---

# Case Info Wrapper

Input representation of a case related to the complaint.

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`accountId`|String|ID of the account associated with the complainant.|Optional|58.0|
|`additionalInfo`|Map\<String, [Generic Object Wrapper](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-requests-generic-object-wrappe.md)>|Additional information about the case.|Optional|58.0|
|`description`|String|Description of the case.|Optional|58.0|
|`origin`|String|Origin of the case. Possible values are:<ul><li>`Email`</li><li>`Phone`</li><li>`Web`</li></ul>|Optional|58.0|
|`reason`|String|Reason for creating the case. Possible values are:<ul><li>`Breakdown`</li><li>`Equipment Complexity`</li><li>`Equipment Design`</li><li>`Feedback`</li><li>`Installation`</li><li>`Other`</li><li>`Performance`</li></ul>|Optional|58.0|
|`status`|String|Status of the case. Possible values are:<ul><li>`Escalated`</li><li>`In Progress`</li><li>`New`</li><li>`On Hold`</li><li>`Response Received`</li><li>`Submitted`</li><li>`Waiting for Customer`</li><li>`Working`</li></ul>|Optional|58.0|
|`subject`|String|Subject of the case.|Optional|58.0|

