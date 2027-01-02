---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: dd6da58369861a83bec9ab967821e997e55df8a5a98fd6030a8ddaeaac0ff143
title: Insurance Invoke Underwriting Rule (POST)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-quoting/business-apis/resources/connect-resources-underwriting-rules-invoke.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-resources-underwriting-rules-invoke.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7d45f1ff7e1cf782df6cbc20e413cb2c4ab153e4af74c07439d653c1502870f5
products:
  - Insurance
---

# Insurance Invoke Underwriting Rule (POST)

Invoke underwriting rules for different object records during run time.

## Resource


```nolang
/connect/insurance/underwriting-rules/invoke
```

## Resource Example

Replace `{yourInstance}` with the My Domain name of your Salesforce org.


```nolang
https://{yourInstance}.salesforce.com/services/data/v68.0/connect/insurance/underwriting-rules/invoke
```

## Available Version

63.0

## HTTP Methods

POST

## Request Body for POST


[Insurance Invoke Underwriting Rule Input](https://developer.salesforce.com/docs/industries/insurance-developer-guide/requests/connect-requests-insurance-invoke-underwriting-rule-input.md)

## Response Body for POST

[Insurance Invoke Underwriting Rule](https://developer.salesforce.com/docs/industries/insurance-developer-guide/responses/connect-responses-insurance-invoke-underwriting-rule-output.md)

