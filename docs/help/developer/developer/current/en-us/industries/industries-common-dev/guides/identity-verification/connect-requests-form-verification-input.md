---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ea2b6731f7950c30b088590b038bc09b1ec3f38f223abde7054a15e815cfa9f1
title: Form Verification
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/identity-verification/connect-requests-form-verification-input.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-requests-form-verification-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 65038e6a73b689b7d1dca9e32f5e175edd1207f62fea99c343f3540db5411cf3
products:
  - Industry Solutions
---

# Form Verification

Input representation of form verification requests.

## JSON Example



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

## Properties

| Name                        | Type                                                                                  | Description                                                          | Required or Optional | Available Version |
| --------------------------- | ------------------------------------------------------------------------------------- | -------------------------------------------------------------------- | -------------------- | ----------------- |
| `developerName`             | String                                                                                | Developer name of the identity verification process detail.          | Required             | 58.0              |
| `formVerificationFieldList` | [Identity Verf Form Field Input[]](connect-requests-form-verification-field-input.md) | Details of the required and optional verification fields and values. | Required             | 58.0              |
| `selectedRecordId`          | String                                                                                | Record ID of the selected customer or representative.                | Required             | 58.0              |
