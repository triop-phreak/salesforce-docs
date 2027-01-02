---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8bef33969ec5a3b6fbeb63fd16a270f85ca1a4927bf918b764337094cda3e4ea
title: ConnectApi.PhoneNumber
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-phone-num.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-phone-num.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 16946df9c42a9f349003e0ec002f7f30925971cc383cf773b0ef697bf71dde3b
products:
  - Salesforce Platform
---

# ConnectApi.PhoneNumber

Phone number.

|Name|Type|Description|Available Version|
|----|----|-----------|-----------------|
|`label`|String|A localized string indicating the phone type.|30.0|
|`phoneNumber`|String|Phone number.|28.0|
|`phoneType`|String|Phone type. Values are:<ul><li>`Fax`</li><li>`Mobile`</li><li>`Work`</li></ul><br/>These values are not localized.|30.0|
|`type`|String|This property is not available after version 29.0. Use the `phoneType` property instead. Values are:<ul><li>`Fax`</li><li>`Mobile`</li><li>`Work`</li></ul><br/>These values are not localized.|28.0–29.0|

**See Also**  


-   [ConnectApi.DatacloudCompany](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/output-classes/apex-connectapi-output-datacloud-company.md)
-   [ConnectApi.DatacloudContact](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/output-classes/apex-connectapi-output-datacloud-contact.md)
-   [ConnectApi.UserDetail](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/output-classes/apex-connectapi-output-user-detail.md)

