---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0728afd5b64313f1c25da87441b87f0cf2b05cc4b588fb70d4020e4cb4632bde
title: Insurance Member Rating (POST)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-group-benefits/business-apis/resources/connect-resources-insurance-individual-members-rating.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-resources-insurance-individual-members-rating.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d5240bcf8cf5eb5343521310f3f8285bf52eea4bdd755fd5af36e5997e221a2a
products:
  - Insurance
---

# Insurance Member Rating (POST)

Calculate pricing along with employee and employer contribution for individual members of a group census based on plan and coverages within the plan.

The prices and contribution are calculated at coverage level and then rolled up to plan and member level.

## Special Access Rule

To use this API, the org must be enabled with Person Account and you must have Census Management user access.

## Resource

`{memberId}` is a placeholder.


```nolang
/connect/insurance/group-census-members/{memberId}/action/rate
```

## Resource Example

Replace `{yourInstance}` with the My Domain name of your Salesforce org.


```nolang
https://{yourInstance}.salesforce.com/services/data/v68.0/connect/insurance/group-census-members/0r6RM0000000h1pYAA/action/rate
```

## Available Version

65.0

## HTTP Methods

POST

## Path Parameter for POST

|Parameter Name|Type|Description|Required or Optional|Available Version|
|--------------|----|-----------|--------------------|-----------------|
|`memberId`|String|ID of the primary group census member for which the rating must be calculated.|Required|65.0|

## Request Body for POST


[Insurance Member Rating Input](https://developer.salesforce.com/docs/industries/insurance-developer-guide/requests/connect-requests-insurance-member-rating-input.md)

## Response Body for POST

[Insurance Member Rating](https://developer.salesforce.com/docs/industries/insurance-developer-guide/responses/connect-responses-insurance-member-rating-output.md)

