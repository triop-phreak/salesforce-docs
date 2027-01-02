---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 97c5e8027df6ac44cebab7a3bce31d1e34fe6d2647c0d0acc176843300586b7a
title: Requirements for Standalone One-Time Order Products
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/billing-developer/guides/blng/blng-dev-standalone-orders-requirements-onetime.md
canonical_url: https://developer.salesforce.com/docs/revenue/billing-developer/guide/blng-dev-standalone-orders-requirements-onetime.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a70dcc57db1e49744d56c219303948ab661835d1f32fed50a8c80245eb55e20c
products:
  - Salesforce Billing
---

# Requirements for Standalone One-Time Order Products

Create a standalone one-time order product through API in Salesforce Lightning or Salesforce Classic.

|Required Editions|
|-----------------|
|Available in: Salesforce Billing Winter ’21 and later|

## Required Fields

|Field|Value|
|-----|-----|
|Billing Rule|[Required]|
|Charge Type|One-Time|
|Revenue Recognition Rule|[Required]|
|Tax Rule|[Required]|

|Field|Value|
|-----|-----|
|Account|[Required]|
|Effective Date|[Required]|
|Price Book|[Required]|
|Status|Draft|

|Field|Value|
|-----|-----|
|Billable Unit Price|Required for invoice runs or Bill Now to pick up the order product for invoicing. We recommend calculating a value based on the formula described in [Recurring Billing and Billable Unit Price](https://help.salesforce.com/articleView?id=blng_recurring_parent.htm&type=5).|
|Billing Rule|[Get value from product]|
|Billing Type|[Required]|
|Charge Type|One-Time|
|Charge Type|[Required]|
|End Date|[Required]|
|Order|[Required]|
|Ordered Quantity|[Required]|
|Price Book Entry|[Required]|
|Quantity|[Required]|
|Reference ID|[Required]|
|Revenue Recognition Rule|[Get value from product]|
|Service Date|[Required]|
|Status|Draft|
|Tax Rule|[Get value from product]|


## Example


```nolang
{
"allOrNone" : true,
"compositeRequest" : [{
  "method" : "POST",
  "url" : "/services/data/v48.0/sobjects/order",
  "referenceId" : "refOrder",
  "body" : { 
      "Status" : "Draft" , 
      "EffectiveDate" : "2020-06-16", 
      "Pricebook2Id" : "Pricebook records ID",
      "AccountId" : "Account records ID"}
  },{
  "method" : "POST",
  "url" : "/services/data/v48.0/sobjects/OrderItem",
  "referenceId" : "refOrderItem",
  "body" : { 
    "Quantity" : "1", 
    "Unitprice" : "10",
    "ServiceDate" : "2020-06-16", 
    "EndDate" : "2020-06-16", 
    "SBQQ__ChargeType__c" : "One-Time",
    "blng__BillableUnitPrice__c" : "10",
    "SBQQ__OrderedQuantity__c" : "1", 
    "SBQQ__Status__c" : "Draft",
    "PricebookEntryId" : "PricebookEntry records ID",
    "orderId" : "@{refOrder.id}"
    }
  }]
}
```

