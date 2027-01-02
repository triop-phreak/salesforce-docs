---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f462bbdbe8d4c25389b8cfa2ee36efdec88afce08505da7825ca36c6e5b551cb
title: Integration Procedure Details
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/omnistudio/omnistudio-api/requests/connect-requests-integration-procedure-cache-input-data.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-requests-integration-procedure-cache-input-data.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e17577d764973e4439eded75c99c8fe8d0e36be48270f2edd65afaa8faba2c1d
products:
  - Industry Solutions
---

# Integration Procedure Details

Input representation of the details of the integration procedures to clear the cache for.

## JSON Example



```nolang
{
  "inputs": [
    {
      "ipkey": "Account_GetAccountDetails",
      "inputData": "{\"Name\": \"Get Account Details\"}",
      "blockName": "Cache"
    }
  ]
}
```

## Properties

| Name        | Type   | Description                                                                                                               | Required or Optional | Available Version |
| ----------- | ------ | ------------------------------------------------------------------------------------------------------------------------- | -------------------- | ----------------- |
| `blockName` | String | Block name of the integration procedure.                                                                                  | Optional             | 64.0              |
| `iPKey`     | String | Unique key that's associated with the integration procedure. The format of the value for this property is `Type_SubType`. | Required             | 64.0              |
| `inputData` | String | Additional data to clear the cache.                                                                                       | Optional             | 64.0              |
