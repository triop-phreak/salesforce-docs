---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 62df25bfa3448e6105a9a802d5fb6ed267f234b1c77e8615f624b29fa3318622
title: ConnectApi.InsuranceErrorRepresentation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-group-benefits/apex-reference/ns-connectapi/output-classes/apex-connectapi-output-insurance-error.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-output-insurance-error.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 00686e3a9b5270520994c79f583dd060968b03b77f34a9438432a47fa97694ed
products:
  - Insurance
---

# ConnectApi.InsuranceErrorRepresentation

Output representation for an error that occurred during an insurance process.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`additionalInfo`|Map\<String, Object>|Map of additional details about the error, such as the ID of the record that caused the failure.|65.0|
|`code`|String|Error code.|65.0|
|`message`|String|Detailed error message.|65.0|

