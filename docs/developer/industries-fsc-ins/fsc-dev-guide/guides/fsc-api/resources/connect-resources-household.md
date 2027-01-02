---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 784c3181664680d801ef362690513183aa93add4491bf0be4a7f28a7a5df2501
title: Household (GET, PUT)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/resources/connect-resources-household.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-resources-household.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8e20a49e9115013134aa60f59bb4a9b28fb6413a6482ee7a3a58131ab012eff9
products:
  - Financial Services
---

# Household (GET, PUT)

Get the details of an existing household, including its members and relationships, or update the household by adding members, member accounts, related contacts, related households, or related accounts.

## Resource


```nolang
/connect/households/${householdId}
```

## Resource Example


```nolang
https://{yourInstance}.salesforce.com/services/data/v68.0/connect/households/001RO000002KN4BYAS
```

{yourInstance} is the domain name of your Salesforce instance.

## Available Version

68.0

## HTTP Methods

GET, PUT

## Request Parameters for GET

|Parameter Name|Type|Description|Required or Optional|Available Version|
|--------------|----|-----------|--------------------|-----------------|
|`householdId`|String|ID of the household to get the details for.|Required|68.0|
|`sections`|String[]|List of household sections to include in the response. If not specified, the API returns all available household sections.|Optional|68.0|

## Response Body for GET

[Household Details Response](https://developer.salesforce.com/docs/industries/fsc-dev-guide/responses/connect-responses-household-detail.md)

## Request Parameters for PUT

|Parameter Name|Type|Description|Required or Optional|Available Version|
|--------------|----|-----------|--------------------|-----------------|
|`householdId`|String|ID of the existing household account to update with additional members and relationships.|Required|68.0|

## Request Body for PUT


[Household Update Input](https://developer.salesforce.com/docs/industries/fsc-dev-guide/requests/connect-requests-household-update-input.md)

## Response Body for PUT

[Household Update Response](https://developer.salesforce.com/docs/industries/fsc-dev-guide/responses/connect-responses-household-update.md)

