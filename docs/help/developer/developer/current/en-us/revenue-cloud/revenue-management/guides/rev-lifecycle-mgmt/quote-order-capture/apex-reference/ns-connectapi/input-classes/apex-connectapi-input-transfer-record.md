---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1347fdc02bdcd56ae047144d08360938e6314e4c847e6226640957c0cd6ca067
title: ConnectApi.TransferRecordInputRepresentation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/quote-order-capture/apex-reference/ns-connectapi/input-classes/apex-connectapi-input-transfer-record.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/apex-connectapi-input-transfer-record.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 20b29b3b173118b2b435dd4d3990d374f8f6801eed8ca1279527e5111aeee471
products:
  - Revenue Cloud
---

# ConnectApi.TransferRecordInputRepresentation

Input representation of the details of the assets to be transferred.

This Apex class is used by the `transferRecords` apex-defined input variable. See [Initiate Transfer Action](https://developer.salesforce.com/docs/invocable-actions/actions-obj-initiate-transfer.md).

|Property|Type|Description|Required or Optional|Available Version|
|--------|----|-----------|--------------------|-----------------|
|`assetId`|String|ID of the asset to transfer.|Required|65.0|
|`transferQuantity`|Double|Transfer quantity for the request.|Required|65.0|

