---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d1d217ef58900dbf2c22b98a6a49b8231e6a511270358e3538014dac70d3f8c0
title: Bulk Record Alerts (Financial Accounts)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/resources/connect-resources-get-financial-accounts-bulk-alerts.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-resources-get-financial-accounts-bulk-alerts.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 342b526a717a9ac487cae6e7fdf68126c62a0569805f57fd6299c0a2585efd90
products:
  - Financial Services
---

# Bulk Record Alerts (Financial Accounts)

Retrieve bulk record alerts. Use to fetch bulk record alerts associated with financial accounts.

You can retrieve these alerts for a financial account:

-   Alerts for the specified financial account.
-   Alerts on financial transactions that are related to the financial account.

## Resource


```nolang
/recordalerts/batch
```

## Resource Examples


```nolang
https://{yourInstance}.SALESFORCE.COM/services/data/vXX.X/recordalerts/batch?
financialAccountIds=0x3R0000026YJ8uIAG,0x3R0000026YJ8uIAG,0x3Dx00000004X2F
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
|`financialAccountIds`|String[]|The IDs of the financial account records on which record alerts are created.|Required|55.0|

## Response Body for GET

[Record Alert Collection Map](https://developer.salesforce.com/docs/industries/industries/responses/connect-responses-record-alert-collection-map.md)

