---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6fa85382b25a3fd512a4ac0c76d61cb1fa8cf0346b13926623f1046e763b56e1
title: Care Request Case Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/requests/connect-requests-care-authorization-case-input.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/connect-requests-care-authorization-case-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 92fa6410049a0093778ba7f90d88a5c10ea258323aea38e6fdcee9d408213db1
products:
  - Life Sciences
---

# Care Request Case Input

Case related to the care request.

## Root XML tag

`<case>`

## Properties

|Name|Type|Description|Required|Available Version|
|----|----|-----------|--------|-----------------|
|`caseOrigin`|String|The source of the case, such as Email, Phone, or Web. Maps to: `Case.Origin`|Yes|46.0|
|`caseReason`|String|The reason why the case was created, such as Instructions not clear, or User didn’t attend training. Maps to: `Case.Reason`|No|46.0|
|`description`|String|A text description of the case. Limit: 32 KB. Maps to: `Case.Description`|No|46.0|
|`parentCaseNumber`|String|The ID of the parent case in the hierarchy. Maps to: `Case.ParentId`|No|46.0|
|`priority`|String|The importance or urgency of the case, such as High, Medium, or Low. Maps to: `Case.Priority`|No|46.0|
|`status`|String|The status of the case. Maps to: `Case.Status`|No|46.0|
|`subject`|String|The subject of the case. Limit: 255 characters. Maps to: `Case.Subject`|Yes|46.0|
|`type`|String|The type of case, such as Feature Request or Question. Maps to: `Case.Type`|No|46.0|
|`suppliedCompany`|String|The company name that was entered when the case was created. This field can't be updated after the case has been created. Maps to: `Case.SuppliedCompany`|No|46.0|
|`suppliedEmail`|String|The email address that was entered when the case was created. This field can't be updated after the case has been created. Maps to: `Case.SuppliedEmail`|No|46.0|
|`suppliedName`|String|The name that was entered when the case was created. This field can't be updated after the case has been created. Maps to: `Case.SuppliedName`|No|46.0|
|`suppliedPhone`|String|The phone number that was entered when the case was created. This field can't be updated after the case has been created. Maps to: `Case.SuppliedPhone`|No|46.0|

