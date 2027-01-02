---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4947286d068541a51730140c8fa92fd9df39844420cf71a058166a23517f0aa5
title: Flexible Hierarchy Node Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/requests/connect-requests-flexible-hierarchy-node-input.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-requests-flexible-hierarchy-node-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 83cbdce85ac893defcaaa074369b21960cc0caabfc7f406866586cbc3915c82c
products:
  - Financial Services
---

# Flexible Hierarchy Node Input

Input representation for a node to add to a flexible hierarchy.

## JSON Example




```nolang
{
  "referenceRecordId": "001xx000003GZ12AAG",
  "referenceRecordObject": "Account",
  "nodeRole": "Subsidiary",
  "sourceSystemName": "ERP",
  "sourceSystemIdentifier": "ERP-100245"
}
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`nodeRole`|String|Role of the flexible hierarchy node within the hierarchy.|Optional|68.0|
|`referenceRecordId`|String|ID of the record, such as an account or a contact, that the new flexible hierarchy node refers to.|Required|68.0|
|`referenceRecordObject`|String|API name of the object that the record specified in `referenceRecordId` belongs to.|Required|68.0|
|`sourceSystemIdentifier`|String|ID of the external source system.|Optional|68.0|
|`sourceSystemName`|String|Name of the external system, if the data of the node is synced or mapped from an external source.|Optional|68.0|
