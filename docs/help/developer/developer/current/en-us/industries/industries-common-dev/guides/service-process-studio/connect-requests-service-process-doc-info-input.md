---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 70c243eeeeb83437a88b5ac472363edd46e621bc885a13a898cb20e66e40ba4f
title: Document Info Attributes
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/service-process-studio/connect-requests-service-process-doc-info-input.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-requests-service-process-doc-info-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1ec4557b77bff6d1fe8a75752dfecc5c5c468e275a5baec4b09f0fc5300398a6
products:
  - Industry Solutions
---

# Document Info Attributes

Input for including documents in a service process.

## JSON Example



```nolang
{
  "documentInfo": [
    {
      "Id": "Doc1",
      "Name": "Receipt",
      "TypeId": "Transaction"
    },
    {
      "Id": "Doc2",
      "Name": "Statement",
      "TypeId": "Transaction"
    }
  ]
}
```

## Properties

| Name     | Type   | Description               | Required or Optional | Available Version |
| -------- | ------ | ------------------------- | -------------------- | ----------------- |
| `Id`     | String | ID of the document.       | Required             | 57.0              |
| `Name`   | String | Name of the document.     | Required             | 57.0              |
| `TypeId` | String | ID for the document type. | Optional             | 57.0              |
