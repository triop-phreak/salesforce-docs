---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: bf670af12ce28f9c9beb523073f689c07f917dbdc909ae986f239dbca4fc2c2d
title: Contract Document Version CC Response
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/clm-developer/guides/contract-lifecycle-mgmt/responses/connect-responses-contract-document-version-c-c.md
canonical_url: https://developer.salesforce.com/docs/revenue/clm-developer/guide/connect-responses-contract-document-version-c-c.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ed5992ea608bc131ff787958be8f928ec2a183c601703f8c8c9f2695ee12d8a8
products:
  - Salesforce Contracts
---

# Contract Document Version CC Response

Output representation of the latest details of a contract document version, including its ID, status, and associated documents and attachments.

## Properties

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`attachments`|[Content Document Response](https://developer.salesforce.com/docs/revenue/clm-developer/guide/connect-responses-connect-api.-content-document-respons.md)[]|Details of the list of attachments associated with the contract document version.|Big, 60.0|60.0|
|`contract​Documents`|[Content Document Response](https://developer.salesforce.com/docs/revenue/clm-developer/guide/connect-responses-connect-api.-content-document-respons.md)[]|Details of the list of documents associated with the contract.|Big, 60.0|60.0|
|`contract​Document​VersionId`|String|Record ID of the associated contract document version.|Small, 60.0|60.0|
|`contract​Documents`|[Content Document Response](https://developer.salesforce.com/docs/revenue/clm-developer/guide/connect-responses-connect-api.-content-document-respons.md)[]|Details of the list of documents associated with the contract.|Big, 60.0|60.0|
|`contract​Id`|String|Record ID of the parent contract.|Small, 60.0|60.0|
|`name`|String|Version name of the contract document version.|Small, 60.0|60.0|
|`status`|String|Status of the contract document version.|Small, 60.0|60.0|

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

