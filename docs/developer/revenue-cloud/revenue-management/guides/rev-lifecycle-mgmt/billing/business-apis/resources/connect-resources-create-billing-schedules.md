---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: af4e643343e4e1e4776298c67fde2fc63c32b807336505ec41b480306183c062
title: Create Billing Schedules for Orders (POST)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/billing/business-apis/resources/connect-resources-create-billing-schedules.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-resources-create-billing-schedules.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b02e59cbc3b91693cd952b40aadee80c00b1d161c6c978f7fdb5cba9ae6903f1
products:
  - Revenue Cloud
---

# Create Billing Schedules for Orders (POST)

Generate billing schedules for orders by using context service.

## Special Access Rules

The org must have the standard billing context definition with the target mapping. This context definition is available in orgs with Billing enabled. Additionally, you need the Create Billing Schedules From Billing Transactions API permission set and the Context Service Runtime permission set to use this API.

See these [requirements](https://help.salesforce.com/s/articleView?id=ind.billing_schedules_create.htm) to learn more about the configuration prerequisites.

## Resource


```nolang
/commerce/invoicing/billing-schedules/actions/create
```

## Resource Example


```nolang
https://{yourInstance}.salesforce.com/services/data/v68.0/commerce/invoicing/billing-schedules/actions/create
```

## Available Version

62.0

## HTTP Methods

POST

## Request Body for POST

**JSON Example**


```nolang
{
    "billingTransactionIds": [ "801xx000003H1H9AAK"]
}
```

**Properties**

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`billing​Transaction​Ids`|String[]|ID of the billing transaction. This property value is the ID of the order if the source of the billing request is for the Order object. If the order product associated with the specified order ID doesn't have an associated billing treatment ID, the API considers the default billing treatment ID. The generated billing schedule group has the default billing treatment ID. The API supports only one billing transaction ID in the input.|Required|62.0|

## Response Body for POST

[Context-Aware Billing Schedule](https://developer.salesforce.com/docs/revenue/revenue-management/responses/connect-responses-context-aware-billing-schedule-output.md)

