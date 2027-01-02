---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b9142afab43cc3251d9acda9b69c300b701660d932d2130a3e476a44befeda48
title: Insurance Underwriting Rules (PATCH)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-product-administration/business-apis/resources/connect-resources-insurance-update-underwriting-rules.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-resources-insurance-update-underwriting-rules.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: eeca561c805e0f6c685ff2097b1a53cea402d09e31717a612a5fe436accaa263
products:
  - Insurance
---

# Insurance Underwriting Rules (PATCH)

Update an existing underwriting rule for a root product.

## Resource

`{underwritingRuleId}` is a placeholder.


```nolang
/connect/insurance/underwriting-rules/{underwritingRuleId}
```

## Resource Example

Replace `{yourInstance}` with the My Domain name of your Salesforce org. `{underwritingRuleId}` is a placeholder.


```nolang
https://{yourInstance}.salesforce.com/services/data/v68.0/connect/insurance/underwriting-rules/{underwritingRuleId}
```

## Available Version

63.0

## HTTP Methods

PATCH

## Request Body for PATCH


[Insurance Update Underwriting Rules Input](https://developer.salesforce.com/docs/industries/insurance-developer-guide/requests/connect-requests-insurance-update-underwriting-rules-input.md)

## Response Body for PATCH

[Insurance Update Underwriting Rules](https://developer.salesforce.com/docs/industries/insurance-developer-guide/responses/connect-responses-insurance-update-underwriting-rules-output.md)

