---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 92576a8cc2619669cd3a0abd044cabfbe551e84c5a2e2ec734122742750378b8
title: External Document Creation Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/clm-developer/guides/contract-lifecycle-mgmt/requests/connect-requests-external-doc-creation-input.md
canonical_url: https://developer.salesforce.com/docs/revenue/clm-developer/guide/connect-requests-external-doc-creation-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1bbad3c006619f56b23c929edd17e292e4b6c7581538b2135adce3f8d5cbad79
products:
  - Salesforce Contracts
---

# External Document Creation Input

Input representation of the request to create an external document.

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`contentVersionId`|String|Content version ID of the document using which new external document is created.|Required|58.0|
|`documentNamePrefix`|String|Document name prefix, which is required to name the newly created external document.|Optional|58.0|
|`isAsync`|String|Determines the way the external document gets created.|Optional|58.0|
|`refObjectId`|String|ID of the reference object. This can be either a document template or a contract ID.|Optional|58.0|

## JSON Example


```nolang

{
  "refObjectId": "",
  "contentversionId": "",
  "documentNamePrefix": "namespaceprefix",
  "isAsync": true
}
```

