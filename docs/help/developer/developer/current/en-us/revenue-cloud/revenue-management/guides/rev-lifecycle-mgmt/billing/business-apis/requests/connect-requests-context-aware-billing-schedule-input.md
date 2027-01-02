---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4fece4ad0ff96c3e7319497408292bcf0175af6f96c15ae7031301269dc3b45d
title: Context-Aware Billing Schedule
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/billing/business-apis/requests/connect-requests-context-aware-billing-schedule-input.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-requests-context-aware-billing-schedule-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 33b6284d24d81ceaa83f060602799954e273900134febda4e00ab075e43b0235
products:
  - Revenue Cloud
---

# Context-Aware Billing Schedule

Input representation of the billing transaction details.

## JSON Example


```nolang
{
    "billingTransactionIds": [ "801xx000003H1H9AAK"]
}
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`billing​Transaction​Ids`|String[]|ID of the billing transaction. This property value is the ID of the order if the source of the billing request is for the Order object. If the order product associated with the specified order ID doesn't have an associated billing treatment ID, the API considers the default billing treatment ID. The generated billing schedule group has the default billing treatment ID. The API supports only one billing transaction ID in the input.|Required|62.0|

