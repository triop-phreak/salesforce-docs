---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0f2815f8c924bd7353f2188e5c58e1b4e8dc7013425f9b355ecb10470600e8ca
title: Identity Verification Using Form Fields
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/identity-verification/connect-resources-post-idv-inputs-submitted-through-form-fields.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-resources-post-idv-inputs-submitted-through-form-fields.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0ddc55908dc034381ba79b06cea6268a733ad5099569f94caab5446a9e398a1a
products:
  - Industry Solutions
---

# Identity Verification Using Form Fields

Verify the identity of a representative or customer by using the inputs submitted through form fields.

## Resource



```nolang
connect/identity-verification/input-verification
```

## Resource Example



```nolang
https://{yourInstance}.salesforce.com/services/data/v68.0connect/identity-verification/input-verification
```

{yourInstance} is the domain name of your Salesforce instance.

## Available Version

58.0

## Requires Chatter

No

## HTTP Methods

POST

## Request Body for POST

### JSON Example



```nolang
{
  "developerName": "SampleAccountSearch",
  "selectedRecordId": "001xx000003DGV3AAO",
  "formVerificationFieldList": {
  "formVerificationFields": [
    {
      "developerName": "SampleAccountName",
      "value": "Acme",
    },
    {
      "developerName": "SampleAccountNumber",
      "value": "123456",
      "isVerified":true
    },
    {
      "developerName": "SamplePhone",
      "value": "4158764524"
    },
    {
      "developerName": "SamplePostalCode",
      "value": "51605"
    }
  ]
  }
}

```

### Properties

| Name                        | Type                                                                                  | Description                                                          | Required or Optional | Available Version |
| --------------------------- | ------------------------------------------------------------------------------------- | -------------------------------------------------------------------- | -------------------- | ----------------- |
| `developerName`             | String                                                                                | Developer name of the identity verification process detail.          | Required             | 58.0              |
| `formVerificationFieldList` | [Identity Verf Form Field Input[]](connect-requests-form-verification-field-input.md) | Details of the required and optional verification fields and values. | Required             | 58.0              |
| `selectedRecordId`          | String                                                                                | Record ID of the selected customer or representative.                | Required             | 58.0              |

## Response Body for POST

[Form Verification](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-form-verification.md)
