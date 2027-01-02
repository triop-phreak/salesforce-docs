---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 291e4599e9e7edc6b94e23f50d04da347dc29f4acecceea3cbef3936c47d57c5
title: Insurance Underwriting Rule Group Status (PATCH)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-product-administration/business-apis/resources/connect-resources-insurance-underwriting-rule-group-status.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-resources-insurance-underwriting-rule-group-status.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 57c2001805402851cda4cba67dcd006ebc4c132a85794cee2380e168cf47f629
products:
  - Insurance
---

# Insurance Underwriting Rule Group Status (PATCH)

Update the status of an underwriting rule group.

## Resource

`{uwrGroupId}` is a placeholder.


```nolang
/connect/insurance/underwriting-rule-group-status/{uwrGroupId}
```

## Resource Example

Replace `{yourInstance}` with the My Domain name of your Salesforce org. `{uwrGroupId}` is a placeholder.


```nolang
https://{yourInstance}.salesforce.com/services/data/v68.0/connect/insurance/underwriting-rule-group-status/{uwrGroupId}
```

## Available Version

63.0

## HTTP Methods

PATCH

## Request Body for PATCH


[Insurance Underwriting Rule Group Update Status Input](https://developer.salesforce.com/docs/industries/insurance-developer-guide/requests/connect-requests-insurance-underwriting-rule-group-update-status-input.md)

## Response Body for PATCH

[Insurance Underwriting Rule Group Update Status](https://developer.salesforce.com/docs/industries/insurance-developer-guide/responses/connect-responses-insurance-underwriting-rule-group-update-status-output.md)

