---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7c17aaae2074dd2cdc123f078f80925e0084b19032064b502f338002c0cc4e8c
title: Using the Revenue Recognition Service With Process Builders
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/billing-developer/guides/blng/apex-class-blng-revenuerecognition-process-builders.md
canonical_url: https://developer.salesforce.com/docs/revenue/billing-developer/guide/apex-class-blng-revenuerecognition-process-builders.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8654c731195d50cc46f987f60b215a77881af0da5bac22e958f6153fcdc500ba
products:
  - Salesforce Billing
---

# Using the Revenue Recognition Service With Process Builders

Process builders provide a convenient way to call the revenue recognition service. After you’ve defined your Revenue Recognition class, your process builder can call the service while passing it key revenue information from the object where you want to recognize revenue.

When you use a process builder to trigger the revenue recognition process, configure your conditions carefully so you don’t accidentally create multiple revenue schedules at once for the same record. For example, if you want to recognize revenue when a contract’s status changes to Activated and your trigger condition checks only that the payment’s status equals Posted, any value change on an activated contract will trigger your process. Instead, use conditions that trigger the process only when a contract’s status *changes* to Activated.

Your process builder calls the `blng.recognizeRevenue` APEX method, which accepts the input parameters defined in [Revenue Recognition Service Developer Guide](https://developer.salesforce.com/docs/revenue/billing-developer/guide/apex-blng-revenuerecognition-intro.md). Take Remember, your RevenueRecognitionInputs class must at least define a Revenue Amount, Revenue Recognition Rule ID, Start Date, ID Source, and Source Field name. Your builder’s Apex variables have to pass at least these five variables to successfully invoke the Revenue Recognition class, and any optional variables that you need.

We recommend defining Apex variables that inherit the value of an equivalent field. When you map a field in the process builder, we recommend using a formula field such as _VALUE(TEXT(Object.[Field]))_. Here are a few examples.

**note:** Currently, currency fields aren’t supported as invocable variables, so we use decimals to define the revenueAmount.

|Object|Apex Variable Type|Object Field|Apex Variable Value|
|------|------------------|------------|-------------------|
|Quote Line|Formula|SBQQ__ListTotal__c|_VALUE(Text([SBQQ__QuoteLine__c].SBQQ__ListTotal__c_|
|Order|Formula|TotalPrice|_VALUE(Text([OrderItem].TotalPrice))_|
|Contract|Formula|Amount|_VALUE(Text(Contract__c.Amount))_|

Here are a few ways you can define a value for Start Date.

|Object|Apex Variable Type|Object Field|Apex Variable Value|
|------|------------------|------------|-------------------|
|Quote Line|Date|SBQQ__Start__Date__c|_[SBQQ__QuoteLine__c].SBQQ__StartDate__c_|
|Order|Date|Effective-Date|_[OrderItem].Order.Effective-Date_|
|Contract|Date|ActivatedDate|_Contract.ActivatedDate_|


## Example

In this example, we want a process builder that recognizes quote line revenue after a quote is approved.

**Criteria:** Executes when any of the conditions are met.

**Conditions**

|Field|Operator|Type|Picklist|
|-----|--------|----|--------|
|_[SBQQ__QuoteLine__c].SBQQ__Quote__r.SBQQ__Status__c_|Equals|Picklist|Approved|

**APEX Variables**

Apex Class: Recognize Revenue

|Field|Type|Value|
|-----|----|-----|
|startDate|Date|_[SBQQ__QuoteLine__c].SBQQ__StartDate__c_|
|sourceFieldName|String|_SBQQ__Quote__Line__c_|
|source|Field Reference|_[SBQQ__QuoteLine__c].Id_|
|revenueAmount|Formula|_VALUE(Text([SBQQ__QuoteLine__c].SBQQ__ListTotal__c))_|
|revenueRecognitionRuleId|Field Reference|_[SBQQ__QuoteLine__c].SBQQ__Product__r.blng__RevenueRecognitionRule__r.Id_|
|endDate|Date|_[SBQQ__QuoteLine__c].SBQQ__EndDate__c_|
|LegalEntityID|Field Reference|_[SBQQ__QuoteLine__c].LegalEntity__c_ <br/>Use a custom quote line field called Legal Entity that looks up to the same legal entity that you plan to use for your order product.|


## Example

In this example, we want a process builder that forecasts revenue when a contract is activated. We’ve defined a custom _blng__Contract__c_ field on the revenue schedule to store the contract’s ID value for `sourceFieldName`. Instead of using a variable from the source entity for our end date, we’ve defined a static date.

**Criteria:** Executes when all of the conditions are met.

**Conditions**

|Field|Operator|Type|Picklist|
|-----|--------|----|--------|
|_Contract_|Is changed|Boolean|True|
|_Contract_|Equals|Picklist|Posted|

**APEX Variables**

Apex Class: Recognize Revenue

|Field|Type|Value|
|-----|----|-----|
|startDate|Date|_Contract.ActivatedDate_|
|sourceFieldName|String|_blng__Contract__c_|
|source|Field Reference|_Contract.Id_|
|revenueAmount|Formula|_VALUE(Text(Contract.blng__Amount__c))_|
|revenueRecognitionRuleId|Field Reference|_[SBQQ__QuoteLine__c].SBQQ__Product__r.blng__RevenueRecognitionRule__r.Id_|
|endDate|Date|_12/31/2019_|


## Example

In this example, we want a process builder that forecasts order product revenue after an order product is activated.

**Criteria:** Executes when all of the conditions are met.

**Conditions**

|Field|Operator|Type|Picklist|
|-----|--------|----|--------|
|_[OrderItem].SBQQ__Status__c_|Is changed|Boolean|True|
|_[OrderItem].SBQQ__Status__c_|Equals|Picklist|Activated|

**APEX Variables**

Apex Class: Recognize Revenue

|Field|Type|Value|
|-----|----|-----|
|startDate|Date|_[OrderItem].Order.Effective-Date_|
|sourceFieldName|String|_blng__OrderProduct__c_|
|source|Field Reference|_[OrderItem].Id_|
|revenueAmount|Formula|_[OrderItem].Id_|
|revenueRecognitionRuleId|Field Reference|_[OrderItem].Product2.blng_Revenue_Recognition_Rule__r.Id_|
|endDate|Date|_[OrderItem].Order.EndDate_|

