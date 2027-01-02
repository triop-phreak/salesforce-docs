---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 69aeca8d6dbb5b1dd585f9b69ad3fbd79d04998dafafee0a8a45fbd78dd12ee0
title: Application Form Contract Documents
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/digital-lending/business-apis/resources/connect-resources-application-form-contract-documents.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-resources-application-form-contract-documents.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f0da06eebb5d7ca4d3e73cc32bb7c10eab8295b48b4a32b67f79e71fe79ab5f8
products:
  - Industry Solutions
---

# Application Form Contract Documents

Get the contract document version details by using the application form ID and the contract documents ID.

## Resource



```nolang
/connect/industries/applicationform/{applicationFormId}/contract-documents
```

The {applicationFormId} parameter is the ID of the application form.

## Resource Example



```nolang
https://{yourInstance}.salesforce.com/services/data/v68.0/connect/industries/applicationform/
00AB0000006genYMAQ/contract-documents
```

{yourInstance} is the domain name of your Salesforce instance.

## Available Version

61.0

## HTTP Methods

GET

## Request Parameters for GET

| Parameter Name              | Type    | Description                                                                          | Required or Optional | Available Version |
| --------------------------- | ------- | ------------------------------------------------------------------------------------ | -------------------- | ----------------- |
| `applicationForm​ProductId` | String  | Product ID of the application form that’s being applied for in the application form. | Optional             | 61.0              |
| `contractLookup​FieldName`  | String  | Name of the contract.                                                                | Optional             | 61.0              |
| `showDetails`               | Boolean | Details of the contract.                                                             | Optional             | 61.0              |

## Response Body for GET

[Application Form Contract Documents Response](https://developer.salesforce.com/docs/industries/industries-common-dev/responses/connect-responses-app-form-contract-documents.md)
