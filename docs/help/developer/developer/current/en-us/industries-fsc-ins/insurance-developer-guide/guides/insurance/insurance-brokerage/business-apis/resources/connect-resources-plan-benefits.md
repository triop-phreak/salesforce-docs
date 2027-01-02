---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e4d6fbed12852fe729df51d45ca299b532e1b3b6ccef4a3ade503d03c218c54c
title: Plan Benefits (GET, POST, PATCH, DELETE)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-brokerage/business-apis/resources/connect-resources-plan-benefits.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-resources-plan-benefits.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 41dec68003029ddbb4055c4bb30c7ffe51647e693a42761b4788f38af6f6a047
products:
  - Insurance
---

# Plan Benefits (GET, POST, PATCH, DELETE)

Get, create, update and delete Insurance Policy Coverage Networks and Insurance Policy Coverage Benefits of an Insurance Policy Coverage.

## Resource

`{coverageId}` is a placeholder.


```nolang
/connect/insurance/brokerage/coverages/{coverageId}/benefits
```

## Resource Example

Replace `{yourInstance}` with the My Domain name of your Salesforce org.


```nolang
https://{yourInstance}.salesforce.com/services/data/v68.0/connect/insurance/brokerage/coverages/0kPxx000000002fEAA/benefits
```

## Available Version

63.0

## HTTP Methods

GET, POST, PATCH, DELETE

## Response Body for GET

[Plan Benefits Details](https://developer.salesforce.com/docs/industries/insurance-developer-guide/responses/connect-responses-get-plan-benefits.md)

## Request Body for POST


[Plan Benefit Input](https://developer.salesforce.com/docs/industries/insurance-developer-guide/requests/connect-requests-plan-benefit-input.md)

## Response Body for POST

[Plan Benefits](https://developer.salesforce.com/docs/industries/insurance-developer-guide/responses/connect-responses-create-plan-benefit-output.md)

## Request Body for PATCH


[Update Plan Benefit Input](https://developer.salesforce.com/docs/industries/insurance-developer-guide/requests/connect-requests-update-plan-benefits-input.md)

## Response Body for PATCH

[Plan Benefits](https://developer.salesforce.com/docs/industries/insurance-developer-guide/responses/connect-responses-create-plan-benefit-output.md)

## Request Parameters for DELETE

|Parameter Name|Type|Description|Required or Optional|Available Version|
|--------------|----|-----------|--------------------|-----------------|
|`benefitIds`|String[]|IDs of Insurance Policy Coverage Benefit. If `benefitIds` are provided, the service will only delete the respective Insurance Policy Coverage Benefit records.|Optional|63.0|
|`networkIds`|String[]|IDs of the Insurance Policy Coverage Network. If`networkIds` are provided, the service will only delete the respective Insurance Policy Coverage Network records and their associated Insurance Policy Coverage Benefit records.|Optional|63.0|

