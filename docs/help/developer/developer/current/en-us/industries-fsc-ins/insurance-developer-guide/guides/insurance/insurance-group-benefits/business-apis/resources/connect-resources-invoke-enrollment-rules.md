---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 55d8d9d478c5d2ea59b04d3b8de353d2a9f61cfa33d369eada417954b593e660
title: Insurance Plans Eligibility Check (POST, PATCH)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-group-benefits/business-apis/resources/connect-resources-invoke-enrollment-rules.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-resources-invoke-enrollment-rules.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3add91e15536c804c8aa2d328dec272ab4267348bfdb8d6838f00c92763c9724
products:
  - Insurance
---

# Insurance Plans Eligibility Check (POST, PATCH)

Evaluate product configuration rules for a group census member based on their selected plan and coverage options during initial enrollment (POST). Reevaluate plan eligibility for a group census member when plans are added or removed (PATCH).

## Resource

`{memberId}` is a placeholder.



```nolang
/connect/insurance/census-management/group-census-members/{memberId}/enrollment-rules/actions/invoke
```

## Resource Example

Replace `{yourInstance}` with the My Domain name of your Salesforce org.



```nolang
https://{yourInstance}.salesforce.com/services/data/v68.0/connect/insurance/census-management/group-census-members/0r6RM0000000h1pYAA/enrollment-rules/actions/invoke
```

## Available Version

66.0

## HTTP Methods

POST, PATCH

## Path Parameter for POST and PATCH

| Name       | Type   | Description                    | Required or Optional | Available Version |
| ---------- | ------ | ------------------------------ | -------------------- | ----------------- |
| `memberId` | String | ID of the group census member. | Required             | 66.0              |

## Request Body for POST


[Insurance Plans Eligibility Create Context Input](https://developer.salesforce.com/docs/industries/insurance-developer-guide/requests/connect-requests-insurance-plans-eligibility-post-input.md)

## Response Body for POST

[Insurance Plans Eligibility Details](https://developer.salesforce.com/docs/industries/insurance-developer-guide/responses/connect-responses-insurance-plans-eligibility-output.md)

## Request Body for PATCH


[Insurance Plans Eligibility Update Context Input](https://developer.salesforce.com/docs/industries/insurance-developer-guide/requests/connect-requests-insurance-plans-eligibility-patch-input.md)

## Response Body for PATCH

[Insurance Plans Eligibility Details](https://developer.salesforce.com/docs/industries/insurance-developer-guide/responses/connect-responses-insurance-plans-eligibility-output.md)
