---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 279b07f0c72886b65d8661562af481b0f12d0ffce1150aa27844cd2fb7aa8af2
title: Insurance Group Rating (POST)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-group-benefits/business-apis/resources/connect-resources-group-rating.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-resources-group-rating.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8a366908e26db7048d3f107a048b5294ba7675aa659ad103ce2593b3bb5a3ef0
products:
  - Insurance
---

# Insurance Group Rating (POST)

Rate a group benefits quote to calculate premiums for all quote line items. Rate specific root plans to calculate premiums for their associated quote line items.

## Resource

`{quoteId}` is a placeholder.



```nolang
/connect/insurance/quotes/{quoteId}/group-rating
```

## Resource Example

Replace `{yourInstance}` with the My Domain name of your Salesforce org.



```nolang
https://{yourInstance}.salesforce.com/services/data/v68.0/connect/insurance/quotes/0Q08d0000004sQzCAI/group-rating
```

## Available Version

65.0

## HTTP Methods

POST

## Path Parameter for POST

| Name      | Type   | Description                     | Required or Optional | Available Version |
| --------- | ------ | ------------------------------- | -------------------- | ----------------- |
| `quoteId` | String | ID of the group benefits quote. | Required             | 65.0              |

## Request Body for POST


[Group Rating Input](https://developer.salesforce.com/docs/industries/insurance-developer-guide/requests/connect-requests-insurance-group-rating-input.md)

## Response Body for POST

[Group Rating Response](https://developer.salesforce.com/docs/industries/insurance-developer-guide/responses/connect-responses-insurance-group-rating-output.md)
