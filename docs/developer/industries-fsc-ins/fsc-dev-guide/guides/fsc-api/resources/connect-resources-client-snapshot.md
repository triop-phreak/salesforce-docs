---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c606c5b944ae55ff3b4745d8e05acb6b38af9042a4ece6aa58c34e94ddbcc523
title: Household Account Snapshot (GET)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/resources/connect-resources-client-snapshot.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-resources-client-snapshot.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a69b6e34fa8ed3e37433d48f7a53f0e3ac67b38bffce0c7c6098714e4f15f874
products:
  - Financial Services
---

# Household Account Snapshot (GET)

Get profile information for a household account, including the account type and the primary member and account field details.

## Resource


```nolang
/connect/nextgenwealth/accounts/ACCOUNT_ID/snapshot
```

## Resource Example


```nolang
https://{yourInstance}.salesforce.com/services/data/v68.0/connect/nextgenwealth/accounts/001_RO000002_KN4_BYAS/snapshot
```

{yourInstance} is the domain name of your Salesforce instance.

## Available Version

67.0

## HTTP Methods

GET

## Request Parameters for GET

|Parameter Name|Type|Description|Required or Optional|Available Version|
|--------------|----|-----------|--------------------|-----------------|
|`accountId`|String|ID of the account whose profile details you want to retrieve. It must be an 18-character record ID.|Required|67.0|
|`accountFields`|String|Comma-separated list of Account field API names whose details you want to retrieve for the specified account. For example, `FinServ__AUM__c` and `FinServ__LastInteraction__c`. The API response includes data only for the specified fields. If not provided, the `accountData` parameter shows empty in the response.|Optional|67.0|
|`primaryMemberFields`|String|Comma-separated list of Account field API names to retrieve for the primary member of the household account. For example, `Name`, `Phone`, and `PersonEmail`. If not specified or if the household doesn't have the primary member configured, this parameter shows empty in the API response.|Optional|67.0|

## Response Body for GET

[Household Account Snapshot Response](https://developer.salesforce.com/docs/industries/fsc-dev-guide/responses/connect-responses-client-snapshot.md)

