---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6e34d70a1bec9e249c6f324221d3bd72ac125c2c846ed6c68a2e185405718c40
title: ConnectApi.OCIUpdateReservationSingleOutputRepresentation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-o-c-i-update-reservation-single-output.md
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

