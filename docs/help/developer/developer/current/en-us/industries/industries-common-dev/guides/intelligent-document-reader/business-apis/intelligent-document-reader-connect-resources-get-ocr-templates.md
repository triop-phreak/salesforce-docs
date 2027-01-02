---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: caf72e78b3139f7674ce5360725a8e84bb9afbf31db7e7c63796c514d71f7f15
title: OCR Templates (GET)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/intelligent-document-reader/business-apis/intelligent-document-reader-connect-resources-get-ocr-templates.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/intelligent-document-reader-connect-resources-get-ocr-templates.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e692423588e09a5e0e65b75085f4d3d6c06189e0727bf5ce8ae02033a343ddda
products:
  - Industry Solutions
---

# OCR Templates (GET)

Retrieve a list of active OCR templates. You can also fetch the OCR templates by document type and target object that are associated with the OCR templates.

## Resource



```nolang
/connect/form-reader/ocrTemplates
```

## Examples



```nolang
https://YOUR_INSTANCE.SALESFORCE.COM/services/data/vXX.X/connect
/form-reader/ocrTemplates?documentTypeId=OdeRM00000000Dj
```



```nolang
https://YOUR_INSTANCE.SALESFORCE.COM/services/data/vXX.X/connect
/form-reader/ocrTemplates?targetObjects=Account,BusinessMilestone
```



```nolang
https://YOUR_INSTANCE.SALESFORCE.COM/services/data/vXX.X/connect
/form-reader/ocrTemplates?documentTypeId=OdeRM00000000Dj&targetObjects=Account.AccountRecordType1
```

## Available Version

55.0

## Requires Chatter

No

## HTTP Methods

GET

## Request Parameters for GET

| Parameter Name   | Type   | Description                                                                                                              | Required or Optional | Available Version |
| ---------------- | ------ | ------------------------------------------------------------------------------------------------------------------------ | -------------------- | ----------------- |
| `documentTypeId` | String | ID of the document type associated with the OCR template.                                                                | Optional             | 55.0              |
| `targetObjects`  | String | List of the target object names associated with the OCR template. You can also specify a target object with record type. | Optional             | 55.0              |

## Response Body for GET

[Template Collection Output](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/intelligent-document-reader-connect-responses-template-collection-output.md)
