---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 26dc6540c12ab40c37e3c1a51ef5f812bae13bd08c8df8b9b9bc9714c622121c
title: Form Verification Field List Output
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/identity-verification/connect-responses-form-verification-field-list.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-form-verification-field-list.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c0c647982002ae4b47750f9feac9a0eab3b7243ca296f74c9b226b33f975daa1
products:
  - Industry Solutions
---

# Form Verification Field List Output

Output representation of form verification field list responses.

## JSON Example



```nolang

    "formVerificationFields": [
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
    ]

```

## Properties

| Property Name            | Type                                                                              | Description                                                                                | Filter Group and Version | Available Version |
| ------------------------ | --------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------ | ------------------------ | ----------------- |
| `formVerificationFields` | [Identity Verf Form Field Output[]](connect-responses-form-verification-field.md) | Details, including verification results, of the required and optional verification fields. | Small, 58.0              | 58.0              |
