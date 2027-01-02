---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ccf1e9c4de6c640afc7330c4b04a2e1588da397ca98b4c7cd5cc264fb7e194f6
title: Referral Form Configurations (GET, PUT)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/resources/connect-resources-referral-form-configuration.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-resources-referral-form-configuration.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d075addc0d413c138d21c6095dedf4f56a4668537f9057165f0e488dc23c3a8a
products:
  - Financial Services
---

# Referral Form Configurations (GET, PUT)

Create or update a referral form configuration record along with its steps, sections, fields, welcome screen, and success screen. Get a paginated list of referral form configuration records.

## Resource


```nolang
/connect/referral-management/form-configurations
```

## Resource Example


```nolang
https://{yourInstance}.salesforce.com/services/data/v68.0/connect/referral-management/form-configurations
```

{yourInstance} is the domain name of your Salesforce instance.

## Available Version

67.0

## HTTP Methods

GET, PUT

## Query Parameters for GET

|Parameter Name|Type|Description|Required or Optional|Available Version|
|--------------|----|-----------|--------------------|-----------------|
|`activeOnly`|Boolean|Indicates whether to return the referral form configuration records that are currently active (`true`) or not (`false`). If not specified, the API returns all the records regardless of status.|Optional|67.0|
|`offset`|Integer|Zero-based index of the first record to return. Use with `pageSize` to page through the results.|Optional|67.0|
|`pageSize`|Integer|Maximum number of records to return in a page. Use with `offset` to page through the results.|Optional|67.0|
|`search`|String|Text to search forms that contain the specified text.|Optional|67.0|

## Response Body for GET

[Referral Form Configuration List](https://developer.salesforce.com/docs/industries/fsc-dev-guide/responses/connect-responses-referral-form-configuration-list.md)

## Request Body for PUT


[Referral Form Configuration Input](https://developer.salesforce.com/docs/industries/fsc-dev-guide/requests/connect-requests-referral-form-configuration-input.md)

## Response Body for PUT

[Referral Form Configuration Response](https://developer.salesforce.com/docs/industries/fsc-dev-guide/responses/connect-responses-referral-form-configuration-output.md)

