---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ce9a5cd7f9cad42889601b7dfc5f2964174a0108d851169bc8d96a2cd861872b
title: Insurance Member Eligible Plans (GET)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-group-benefits/business-apis/resources/connect-resources-get-member-eligible-plans.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-resources-get-member-eligible-plans.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d1c5d9ddb3bc374507099b48de3843a0a835cc7be0f4a8ade742ac749bd872f4
products:
  - Insurance
---

# Insurance Member Eligible Plans (GET)

Get the contract group plans for which a group census member and their dependents are eligible.

## Resource

`{memberId}` is a placeholder.



```nolang
/connect/insurance/census-management/group-census-members/{memberId}/eligible-plans
```

## Resource Example

Replace `{yourInstance}` with the My Domain name of your Salesforce org.



```nolang
https://{yourInstance}.salesforce.com/services/data/v68.0/connect/insurance/census-management/group-census-members/0r6RM0000000h1pYAA/eligible-plans
```

## Available Version

65.0

## HTTP Methods

GET

## Path Parameter for GET

| Name       | Type   | Description                    | Required or Optional | Available Version |
| ---------- | ------ | ------------------------------ | -------------------- | ----------------- |
| `memberId` | String | ID of the group census member. | Required             | 65.0              |

## Request Parameter for GET

| Parameter Name             | Type    | Description                                                                                                                                               | Required or Optional | Available Version |
| -------------------------- | ------- | --------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------- | ----------------- |
| `shouldInclude​Dependents` | Boolean | Indicates whether to include the eligible plans for the member's dependents in the response (`true`) or not (`false`). <br/>The default value is `false`. | Optional             | 65.0              |

## Response Body for GET

[Insurance Member Eligible Plans Response](https://developer.salesforce.com/docs/industries/insurance-developer-guide/responses/connect-responses-insurance-get-members-plans.md)
