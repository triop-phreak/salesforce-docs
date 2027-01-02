---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d83c26ae3d54ee86a5bfb18847b41bfcf213d7f1ca1c23a7d018758819b50fb2
title: Document Clause Fields Response
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/clm-developer/guides/contract-lifecycle-mgmt/responses/connect-responses-document-clause-fields-respons.md
canonical_url: https://developer.salesforce.com/docs/revenue/clm-developer/guide/connect-responses-document-clause-fields-respons.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d9ecc6fa6f0ce1704302d420d72f35fcbf97e07c31a553d356ed2c6261f7a27a
products:
  - Salesforce Contracts
---

# Document Clause Fields Response

Output representation for the list of document clause fields.

## Properties

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`fieldValues`|String[]|The values returned for the document clause fields based on the query parameter specified in the request.|Small, 57.0|57.0|

## JSON Example


```nolang

{
  "fieldValues": [
    "english",
    "spanish",
    "german"
  ]
}
```

