---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 215fe5d7a3bb209d05aaf4148d98063d9e22fc1a4da4097bc24185a1affb8ee9
title: Rules Application (POST)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/billing/business-apis/resources/connect-resources-rules-application.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-resources-rules-application.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b33c6dd0f4180d4bf0ecfab62de063f6b42b9e0fc890db94f28175927b3f9a65
products:
  - Revenue Cloud
---

# Rules Application (POST)

Apply payments and credits to an account's invoices based on specified rules defined on the Billing Settings page.

This API uses predefined logic to allocate payments and credits, reducing any manual intervention and errors.

## Resource


```nolang
/revenue/billing/transactions/actions/apply
```

## Resource Example


```nolang
https://{yourInstance}.salesforce.com/services/data/v68.0/revenue/billing/transactions/actions/apply
```

## Available Version

66.0

## HTTP Methods

POST

## Request Body for POST

**JSON Example**


```nolang
{
  "accountId": "001xx000003DGbQAAW",
  "targetDate": "2024-01-15"
}
```

**Properties**

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`accountId`|String|ID of the account to perform the settlement of payments and credits against invoices in adherence with the applied rules.|Required|66.0|
|`targetDate`|String|The date used to select invoices and invoice lines with a posted date equal to or later than the target date to apply payments and credits.|Optional|66.0|

## Response Body for POST

[Rules Application](https://developer.salesforce.com/docs/revenue/revenue-management/responses/connect-responses-rules-application-output.md)

