---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2c6aa249a060d1c394d74226efe82667c6b4dfc46e9e154ab168c76f09ea17e7
title: Policy Renewals (POST)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-group-benefits/business-apis/resources/connect-resources-insurance-group-census-renew-policies.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-resources-insurance-group-census-renew-policies.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6bc9299714728356f1cb310a8df701a97f08f8e74befc7ac926a6ac2264cf806
products:
  - Insurance
---

# Policy Renewals (POST)

Renew insurance policies of group census members for a contract renewal. This API creates insurance policies under the renewed contract for each primary census member in the specified group census, links the new policies to their previous policies, and records renewal transactions. The API runs asynchronously and returns a request ID that you can use to track the job status.

## Resource

`{censusId}` is a placeholder.


```nolang
/connect/insurance/group-censuses/{censusId}/policies/actions/renew
```

## Resource Example

Replace `{yourInstance}` with the My Domain name of your Salesforce org.


```nolang
https://{yourInstance}.salesforce.com/services/data/v68.0/connect/insurance/group-censuses/0rfxx000000001aEAA/policies/actions/renew
```

## Available Version

68.0

## HTTP Methods

POST

## Path Parameter for POST

|Parameter Name|Type|Description|Required or Optional|Available Version|
|--------------|----|-----------|--------------------|-----------------|
|`censusId`|String|ID of the group census whose primary members' policies must be renewed.|Required|68.0|

## Request Body for POST


[Insurance Group Renewal Input](https://developer.salesforce.com/docs/industries/insurance-developer-guide/requests/connect-requests-insurance-group-renewal-input.md)

## Response Body for POST

[Insurance Group Renewal Response](https://developer.salesforce.com/docs/industries/insurance-developer-guide/responses/connect-responses-insurance-group-renewal.md)

