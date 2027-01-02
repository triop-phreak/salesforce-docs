---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3d761e4ef66e72441e70af9ba8b8567c2d0f181b7df6d6048b359376f2d0c3fb
title: Bulk Record Alerts (Person Accounts)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/resources/connect-resources-get-person-accounts-bulk-alerts.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-resources-get-person-accounts-bulk-alerts.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5831f5c105faae29971144e8341f8324b900b7786f7cee1bbc38db8ae427d06c
products:
  - Financial Services
---

# Bulk Record Alerts (Person Accounts)

Retrieve bulk record alerts. Use to fetch bulk record alerts associated with person accounts.

You can retrieve these alerts for a person account:

-   Alerts for the specified person account.
-   Alerts for the financial accounts owned by the person.
-   Alerts on financial transactions that are related to the financial accounts.

## Resource


```nolang
/recordalerts/batch
```

## Resource Examples


```nolang
https://{yourInstance}.SALESFORCE.COM/services/data/vXX.X/recordalerts/batch?
personIds=001R0000026YJ8uIAG,001R0000026YJ8uIAG,001x00000004
```

{yourInstance} is the domain name of your Salesforce instance.

## Available Version

55.0

## Requires Chatter

No

## HTTP Methods

GET

## Request Parameters for GET

|Parameter Name|Type|Description|Required or Optional|Available Version|
|--------------|----|-----------|--------------------|-----------------|
|`personIds`|String[]|The IDs of the person records on which record alerts are created.|Required|55.0|

## Response Body for GET

[Record Alert Collection Map](https://developer.salesforce.com/docs/industries/industries/responses/connect-responses-record-alert-collection-map.md)

