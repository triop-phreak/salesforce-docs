---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b26336ea61996fd05fc4692e7f3cc4c6c0fd537766a8fc5b8dd1dc8e9fd6742e
title: Requirements for Standalone Evergreen Order Products
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/billing-developer/guides/blng/blng-dev-standalone-orders-requirements-termed-evergreen.md
canonical_url: https://developer.salesforce.com/docs/revenue/billing-developer/guide/blng-dev-standalone-orders-requirements-termed-evergreen.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0663d389bfba837fc1a896720a41b1ba1e166c7afef099394e3cfb70dc7ea963
products:
  - Salesforce Billing
---

# Requirements for Standalone Evergreen Order Products

Create a monthly evergreen order product through API in Salesforce Lightning or Salesforce Classic.

|Required Editions|
|-----------------|
|Available in: Salesforce Billing Winter ’21 and later|

## Required Fields

|Field|Value|
|-----|-----|
|Billing Frequency|Monthly, Quarterly, Semiannual, or Annual|
|Billing Rule|[Required]|
|Charge Type|Recurring|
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
|Billing Frequency|Monthly|
|Billing Rule|Get value from product|
|Billing Type|[Required]|
|Charge Type|Recurring|
|Charge Type|[Required]|
|End Date|[Required]|
|Order|[Required]|
|Ordered Quantity|[Required]|
|Price Book Entry|[Required]|
|Product Subscription Type|Evergreen|
|Quantity|[Required]|
|Reference ID|[Required]|
|Revenue Recognition Rule|Get value from product|
|Service Date|[Required]|
|Status|Draft|
|Subscription Type|Evergreen|
|Tax Rule|Get value from product|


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
      "Pricebook2Id" : "Price records ID",
      "AccountId" : "Account records ID"}
  },{
  "method" : "POST",
  "url" : "/services/data/v48.0/sobjects/OrderItem",
  "referenceId" : "refOrderItem",
  "body" : { 
    "Quantity" : "1", 
    "Unitprice" : "50",
    "ServiceDate" : "2020-06-16", 
    "SBQQ__ProductSubscriptionType__c" : "*Evergreen*", 
    "SBQQ__SubscriptionType__c" : "*Evergreen*",
    "SBQQ__ChargeType__c" : "Recurring",
    "SBQQ__BillingType__c" : "Advance",
    "SBQQ__BillingFrequency__c" : "Monthly",
    "blng__BillableUnitPrice__c" : "50",
    "SBQQ__OrderedQuantity__c" : "1", 
    "SBQQ__DefaultSubscriptionTerm__c" : "1", 
    "SBQQ__Status__c" : "Draft", 
    "SBQQ__ContractAction__c" : "New"
    "PricebookEntryId" : "PricebookEntry records ID",
    "orderId" : "@{refOrder.id}"
    }
  }]
}
```

