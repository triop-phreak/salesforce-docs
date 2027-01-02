---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e53d2c34e1ee2039fd1c850a7eaff2288f600f23f84d9e36ae75322f90ab3f21
title: ConnectApi.OCICreateReservationSingleOutputRepresentation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-o-c-i-create-reservation-single-output.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-o-c-i-create-reservation-single-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 441b3393ac0d98563e5b261ed4cf4c4513a6f016b916ccb08f86f06464b778df
products:
  - Salesforce Platform
---

# ConnectApi.OCICreateReservationSingleOutputRepresentation

Details of an inventory reservation for one product.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`errorCode`|String|The error code, if any.|51.0|
|`locationGroupIdentifier`|String|Identifier of the location group where the inventory is reserved.|51.0|
|`locationIdentifier`|String|Identifier of the location where the inventory is reserved.|51.0|
|`quantity`|Double|The reserved quantity of the product.|51.0|
|`stockKeepingUnit`|String|The SKU of the reserved product.|51.0|

