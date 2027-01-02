---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d8e21f81bfc85dfbb9e13293e5afe8d298dd3a9dba078044d77f63a486a5c3ee
title: External Documents (GET, POST)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/clm-developer/guides/contract-lifecycle-mgmt/resources/external-document/connect-resources-external-document.md
canonical_url: https://developer.salesforce.com/docs/revenue/clm-developer/guide/connect-resources-external-document.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: fdaceef303ca4eae4e7b8392ddf5a42db8eb87038a15e881e965f17b117e7714
products:
  - Salesforce Contracts
---

# External Documents (GET, POST)

Get information about external document details and update.

## Resource


```nolang
/connect/external-document
```

## Example URI


```nolang
https://YOUR_INSTANCE.salesforce.com/services/data/v58.0/connect/external-document
```

## Available Version

58.0

## Example for GET

**note:** You can access the external document details using the reference object such as document template, contract document version or using the external document ID.


```nolang
https://YOUR_INSTANCE.salesforce.com/services/data/v58.0/connect/external-document?externalDocumentId=${externalDocumentId}
```


```nolang
https://YOUR_INSTANCE.salesforce.com/services/data/v58.0/connect/external-document?refObjectId=${refObjectId}
```


```nolang
https://YOUR_INSTANCE.salesforce.com/services/data/v58.0/connect/external-document?externalDocumentId=${externalDocumentId}&refObjectId=${refObjectId}
```

## Example for POST


```nolang
https://YOUR_INSTANCE.salesforce.com/services/data/v58.0/connect/external-document
```

## HTTP Methods

GET, POST

## Query Parameters for GET

|Parameter Name|Type|Description|Required or Optional|Available Version|
|--------------|----|-----------|--------------------|-----------------|
|`externalDocumentId`|String|ID of an external document record.|Required|58.0|
|`refObjectId`|String|ID for the salesforce reference object.|Required|58.0|

## Response Body for GET

[External Document Output](https://developer.salesforce.com/docs/revenue/responses/connect-responses-external-document-output.md)

## Request Body for POST

**JSON Example**


```nolang

{
  "refObjectId": "",
  "contentversionId": "",
  "documentNamePrefix": "namespaceprefix",
  "isAsync": true
}
```

**Properties**

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`contentVersionId`|String|Content version ID of the document using which new external document is created.|Required|58.0|
|`documentNamePrefix`|String|Document name prefix, which is required to name the newly created external document.|Optional|58.0|
|`isAsync`|String|Determines the way the external document gets created.|Optional|58.0|
|`refObjectId`|String|ID of the reference object. This can be either a document template or a contract ID.|Optional|58.0|

## Response Body for POST

[External Document Creation Output](https://developer.salesforce.com/docs/revenue/responses/connect-responses-external-doc-creation-output.md)

