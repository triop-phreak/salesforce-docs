---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f6a87e3bd78fbefc7dd0a540557d9718be513bdb7f68563f466054a485dfbc88
title: Group Census Members With Plans (POST, PATCH)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-group-benefits/business-apis/resources/connect-resources-insurance-group-census-members-with-plans.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-resources-insurance-group-census-members-with-plans.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ec528d58323af323a422bd87467ac57f5cff4667b7f3e3ed746912fc4cbe1b2b
products:
  - Insurance
---

# Group Census Members With Plans (POST, PATCH)

Add or update a family of group census members and their insurance plans in a group census. Use POST to add members and plans, and PATCH to update an existing family and the plans associated with those members.

## Resource

`{censusId}` is a placeholder.


```nolang
/connect/insurance/group-censuses/{censusId}/members-with-plans
```

## Resource Example

Replace `{yourInstance}` with the My Domain name of your Salesforce org.


```nolang
https://{yourInstance}.salesforce.com/services/data/v68.0/connect/insurance/group-censuses/0rfxx000000001aEAA/members-with-plans
```

## Available Version

68.0

## HTTP Methods

POST, PATCH

## Path Parameter for POST and PATCH

|Parameter Name|Type|Description|Required or Optional|Available Version|
|--------------|----|-----------|--------------------|-----------------|
|`censusId`|String|ID of the group census that the members and plans belong to.|Required|68.0|

## Request Body for POST


[Members With Plans Input](https://developer.salesforce.com/docs/industries/insurance-developer-guide/requests/connect-requests-members-with-plans-input.md)

## Response Body for POST

[Members With Plans Response](https://developer.salesforce.com/docs/industries/insurance-developer-guide/responses/connect-responses-members-with-plans.md)

## Request Body for PATCH


[Members With Plans Input](https://developer.salesforce.com/docs/industries/insurance-developer-guide/requests/connect-requests-members-with-plans-input.md)

## Response Body for PATCH

[Members With Plans Response](https://developer.salesforce.com/docs/industries/insurance-developer-guide/responses/connect-responses-members-with-plans.md)

