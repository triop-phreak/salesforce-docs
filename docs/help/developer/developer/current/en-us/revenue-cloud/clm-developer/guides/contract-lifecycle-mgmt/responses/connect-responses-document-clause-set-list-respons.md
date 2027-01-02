---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e56c1b5fc39b2de7e7f91e146d9c8746b90926ce6ab5d1ca8a7c212fd06e3e26
title: Document Clause Set List Response
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/clm-developer/guides/contract-lifecycle-mgmt/responses/connect-responses-document-clause-set-list-respons.md
canonical_url: https://developer.salesforce.com/docs/revenue/clm-developer/guide/connect-responses-document-clause-set-list-respons.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2b46cc3385162babc80b784148e1c7c479ad8c9a0388b4db01059e6a451b2360
products:
  - Salesforce Contracts
---

# Document Clause Set List Response

Output representation for the list of document clause set.

## Properties

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`documentClauseSets`|[Document Clause Set Response[]](connect-responses-document-clause-set-respons.md)|The list of document clause set.|Small, 57.0|57.0|

## JSON Example


```nolang

{
  "documentClauseSets": [
    {
      "id": "123",
      "name": "Governing Law",
      "category": "00x40Axgdg0538F",
      "categoryName": "Confidential",
      "defaultLanguage": "English",
      "status": "Active"
    },
    {
      "id": "124",
      "name": "Governing Market Place",
      "category": "00x40Axgdg0538F",
      "categoryName": "Confidential",
      "defaultLanguage": "English",
      "status": "Active"
    }
  ]
}
```

