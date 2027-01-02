---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: af24de17b4b2e1527712c2b329825e49f0979554452837961db4ff48aa098a09
title: ConnectApi.OCIUpdateReservationSingleOutputRepresentation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-o-c-i-update-reservation-single-output.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-o-c-i-update-reservation-single-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e14713669b8cfcd103773942ab9bd433fe26dc9f7319d6246c22050eeaf8553f
products:
  - Salesforce Platform
---

# ConnectApi.OCIUpdateReservationSingleOutputRepresentation

Details of an updated reservation for one product.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`adjustment`|Double|The total reservation adjustment.|61.0|
|`errorCode`|String|The error code, if any.|61.0|
|`locationGroupIdentifier`|String|Identifier of the location group where the inventory is reserved.|61.0|
|`locationIdentifier`|String|Identifier of the location where the inventory is reserved.|61.0|
|`quantity`|Double|The total reservation quantity of the product.|61.0|
|`stockKeepingUnit`|String|The SKU of the updated product.|61.0|

