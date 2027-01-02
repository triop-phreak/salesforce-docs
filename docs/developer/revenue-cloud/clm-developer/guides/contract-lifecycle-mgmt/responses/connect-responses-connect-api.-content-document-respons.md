---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a4aa8a986c335c55d1d5bdafd0c741149ce87519a0a8c9ae357abb6f390146f0
title: Content Document Response
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/clm-developer/guides/contract-lifecycle-mgmt/responses/connect-responses-connect-api.-content-document-respons.md
canonical_url: https://developer.salesforce.com/docs/revenue/clm-developer/guide/connect-responses-connect-api.-content-document-respons.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b71e7cedcaaa5489a6e4cb973c90632e045b6454ed83f7bc780e206e8c24f911
products:
  - Salesforce Contracts
---

# Content Document Response

Output representation of the individual content documents.

## Properties

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`content​DocumentId`|String|Record ID of the content document.|Small, 60.0|60.0|
|`contentDocument​LinkId`|String|Record ID of the content document link.|Small, 60.0|60.0|
|`contractDocument​VersionId`|String|Record ID of the linked ContractDocumentVersion object.|Small, 60.0|60.0|
|`created​Date`|String|Creation date of the content document.|Small, 60.0|60.0|
|`file​Extension`|String|File extension of the content document.|Small, 60.0|60.0|
|`isShared​Externally`|Boolean|Indicates if the file can be viewed by all users (`true`) or not (`false`). The default value is true.|Small, 60.0|60.0|
|`lastModified​Date`|String|Last modification date of the content document.|Small, 60.0|60.0|
|`title`|String|Title of the content document.|Small, 60.0|60.0|

## JSON Sample


```nolang
{
  "contractId": "contractId_value",
  "contractDocumentVersionId": "contractDocumentVersionId_value",
  "status": "",
  "contractDocuments": [
    {
      "contentDocumentId": "contentDocumentId_value1",
      "contractDocumentVersionId": "contractDocumentVersionId_value1",
      "createdDate": "createdDate_value1",
      "fileExtension": "fileExtension_value1",
      "lastModifiedDate": "lastModifiedDate_value1",
      "title": "title_value1",
      "isSharedExternally": true
    }
  ],
  "attachments": [
    {
      "contentDocumentId": "contentDocumentId_value2",
      "contractDocumentVersionId": "contractDocumentVersionId_value2",
      "createdDate": "createdDate_value2",
      "fileExtension": "fileExtension_value2",
      "lastModifiedDate": "lastModifiedDate_value2",
      "title": "title_value2",
      "isSharedExternally": true
    }
  ]
}
```

