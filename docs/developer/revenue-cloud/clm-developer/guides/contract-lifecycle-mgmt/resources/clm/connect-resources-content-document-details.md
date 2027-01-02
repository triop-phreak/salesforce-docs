---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c05f2ec7740e399d179660a736262f19ff69ba112fa701af805d265a17d9a8b1
title: Content Document Details (GET, DELETE, PATCH)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/clm-developer/guides/contract-lifecycle-mgmt/resources/clm/connect-resources-content-document-details.md
canonical_url: https://developer.salesforce.com/docs/revenue/clm-developer/guide/connect-resources-content-document-details.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a035d381d423c0462130136a4ed5887cc8c9b7f66ac86e30270c34abb152c6f5
products:
  - Salesforce Contracts
---

# Content Document Details (GET, DELETE, PATCH)

Get content document details associated with a contract document version. Delete content document details associated with a contract document version. Update the content document details associated with a contract document version.

## Resource


```nolang
/connect/clm/contract-document-version/$CONTRACT_DOCUMENT_VERSION_ID/content-documents
```

## Available Version

56.0

## HTTP Methods

GET, DELETE, PATCH

## Example for GET


```nolang
https://YOUR_INSTANCE.salesforce.com/services/data/v56.0/connect/clm/contract-document-version/$0qtXXXXXXX/content-documents
```

## Example for DELETE


```nolang
https://YOUR_INSTANCE.salesforce.com/services/data/v56.0/connect/clm/contract-document-version/$0qtXXXXXXX}/content-documents?contentDocumentId=$069XXXXXXX
```

## Example for PATCH


```nolang
https://YOUR_INSTANCE.salesforce.com/services/data/v60.0/connect/clm/contract-document-version/$0qtXXXXXXX/content-document?contentDocumentId=
069XXXXXXX&share=true
```

## Request Parameters for DELETE

|Parameter Name|Type|Description|Required or Optional|Available Version|
|--------------|----|-----------|--------------------|-----------------|
|`contentDocumentId`|String|ID of the content document object created for an attachment.|Required|56.0|

## JSON Example for DELETE


```nolang

{
    "contractDocumentVersionId": "0qtXXXXXXX" // The contractDocumentVersionId for which the attachment is to be Deleted.
    "contentDocumentId" : "069XXXXXXX" // The ContentDocumentId is ID of ContentDocument created for attachment
}

```

## Response Body for GET

[Content Document List](https://developer.salesforce.com/docs/revenue/responses/connect-responses-content-document-list-respons.md)

## Request Parameters for PATCH

|Parameter Name|Type|Description|Required or Optional|Available Version|
|--------------|----|-----------|--------------------|-----------------|
|`contentDocumentId`|String|ID of the content document whose sharing status is being updated.|Required|60.0|
|`share`|Boolean|Indicates whether sharing is enabled (`true`) or disabled (`false`) for the content document.|Required|60.0|

## Response Body for PATCH

[Generic Output](https://developer.salesforce.com/docs/revenue/responses/connect-responses-generic-output.md)[]

