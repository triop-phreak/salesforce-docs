---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 52b17297da0516bc95886dc412c630ead63a424e6c46b6efb09e9a98053ac2b0
title: Form Verification Field
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/identity-verification/connect-requests-form-verification-field-input.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-requests-form-verification-field-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9d7c85c7fc80496cda5df173a4be3162d81478bc01bb5562b9e795320c311974
products:
  - Industry Solutions
---

# Form Verification Field

Input representation of form verification field requests.

## JSON Example



```nolang
{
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

```

## Properties

| Name            | Type    | Description                                                                                                                                | Required or Optional | Available Version |
| --------------- | ------- | ------------------------------------------------------------------------------------------------------------------------------------------ | -------------------- | ----------------- |
| `developerName` | String  | Developer name of the identity verification process field.                                                                                 | Required             | 58.0              |
| `isVerified`    | Boolean | Indicates whether the input that isn't submitted through a form field is verified (`true`) or not (`false`). The default value is `false`. | Optional             | 58.0              |
| `value`         | String  | Input value of the field.                                                                                                                  | Required             | 58.0              |
