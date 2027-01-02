---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: fd31b2e9db5cfb99a8f9bec1c4ba85cd0377943de677bf38d178f810beed8fc8
title: Form Verification Field Output
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/identity-verification/connect-responses-form-verification-field.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-form-verification-field.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 946a6fdfa82e73307e8420ccfdf72e3de59f034ee943db30a49f041522f90aab
products:
  - Industry Solutions
---

# Form Verification Field Output

Output representation of form verification field responses.

## JSON Example



```nolang

    {
      "developerName": "SampleAccountName",
      "isVerified": true
    },
    {
      "developerName": "SampleAccountNumber",
      "isVerified": true
    },
    {
      "developerName": "SamplePhone",
      "value": "4158764524",
      "isVerified": false
    },
    {
      "developerName": "SamplePostalCode",
      "isVerified": true
    }

```

## Properties

| Property Name   | Type    | Description                                                                                                  | Filter Group and Version | Available Version |
| --------------- | ------- | ------------------------------------------------------------------------------------------------------------ | ------------------------ | ----------------- |
| `developerName` | String  | Developer name of the identity verification process field.                                                   | Small, 58.0              | 58.0              |
| `isVerified`    | Boolean | Indicates whether the input that isn't submitted through a form field is verified (`true`) or not (`false`). | Small, 58.0              | 58.0              |
| `value`         | String  | Input value of the field. The field values that fail verification are included in the representation.        | Small, 58.0              | 58.0              |
