---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 72c5dd637697e071956f0ebaebbc5d0a3768347aa54811eac754bfe6bdbb7de7
title: OCR Templates (GET)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/intelligent-form-reader/resources/form-reader/connect-resources-get-ocr-templates.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-resources-get-ocr-templates.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3b7bd8ea78fb1f7a45a187c4be1c7f55003a65fe53a2317ef05f5cae55551dd5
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
https://{yourInstance}.salesforce.com/services/data/vXX.X/connect
/form-reader/ocrTemplates?documentTypeId=OdeRM00000000Dj
```

{yourInstance} is the domain name of your Salesforce instance.



```nolang
https://{yourInstance}.salesforce.com/services/data/vXX.X/connect
/form-reader/ocrTemplates?targetObjects=Account,BusinessMilestone
```



```nolang
https://{yourInstance}.salesforce.com/services/data/vXX.X/connect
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

[Template Collection Output](https://developer.salesforce.com/docs/industries/responses/connect-responses-template-collection-output.md)
