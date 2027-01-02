---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: addf55cf79cecb3fc99fc08be0093a8de05f9ff50c9fac7c527207fd34334ce5
title: Insurance Underwriting Rules (POST)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-product-administration/business-apis/resources/connect-resources-insurance-create-underwriting-rules.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-resources-insurance-create-underwriting-rules.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 40d1a28cee596d9997de9dce48d6d4d67da5d5a4d2570d30bc517cfdbb62901d
products:
  - Insurance
---

# Insurance Underwriting Rules (POST)

Create an underwriting rule for a root product based on the selected state definition, transition, and object name.

## Resource


```nolang
/connect/insurance/underwriting-rules
```

## Resource Example

Replace `{yourInstance}` with the My Domain name of your Salesforce org.


```nolang
https://{yourInstance}.salesforce.com/services/data/v68.0/connect/insurance/underwriting-rules
```

## Available Version

63.0

## HTTP Methods

POST

## Request Body for POST


[Insurance Create Underwriting Rules Input](https://developer.salesforce.com/docs/industries/insurance-developer-guide/requests/connect-requests-insurance-create-underwriting-rules-input.md)

## Response Body for POST

[Insurance Create Underwriting Rules](https://developer.salesforce.com/docs/industries/insurance-developer-guide/responses/connect-responses-insurance-create-underwriting-rules-output.md)

