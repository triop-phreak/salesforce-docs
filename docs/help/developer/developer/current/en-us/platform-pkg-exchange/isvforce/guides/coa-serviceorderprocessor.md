---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0cb88efd14437380724c23f5a9cca674276fff5bc1b847aafa74a84efc28ef38
title: Partner Order Submit API
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-pkg-exchange/isvforce/guides/coa-serviceorderprocessor.md
canonical_url: https://developer.salesforce.com/docs/platform/isvforce/guide/coa-serviceorderprocessor.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c17daa46f267412627f8a0a6923132632a1fc8e32911d548b9852ab2f7ec9b01
products:
  - AppExchange
---

# Partner Order Submit API

(No longer supported and available only in version 1.39 and earlier of the Channel Order App. Migrate to the Channel Order Apex API.) Send orders to Salesforce immediately or asynchronously using the Partner Order Submit API.

**important:** In Channel Order App (COA) v2.0 and later, the Channel Order Apex API replaces the Partner Order Submit API. If you have any existing integrations with the Partner Order Submit API, migrate them to the Channel Order Apex API.

## Syntax

```apex
channel_orders.ServiceOrderProcessor.sendOrder()
channel_orders.ServiceOrderProcessor.sendOrderAsync()

```

**note:** When you submit an order using `sendOrder` or `sendOrderAsync`, include an order ID or set of order IDs as the argument. For example, `channel_orders.ServiceOrderProcessor.sendOrder(orderId)`.

## Usage

Use `sendOrderAsync` when you want to create or update multiple orders and send them in the same transaction. See the example in this section for more details.

## Rules and Guidelines

It’s an Apex implementation, so all Apex usage rules and limits apply. Salesforce supports only one order per call.

Use the Partner Submit API to send an order after it has been created using a valid Service Order ID. You can create Service Order and Service Order Detail records using the Channel Order App, data loading, or automated processing.

Each order must include the fields listed on the Service Order and Service Order Detail objects.

## Methods

The ServiceOrderProcessor object supports the following methods.

|Name|Arguments|Description|
|----|---------|-----------|
|`sendOrder`|ID|Submit an order with a single ID immediately.|
|`sendOrder`|Set of IDs|Submit an order with a set of IDs immediately.|
|`sendOrderAsync`|ID|Submit an order with a single ID asynchronously (`@future`).|
|`sendOrderAsync`|Set of IDs|Submit an order with a set of IDs asynchronously (`@future`).|

## Example: Batching on the Partner Order Submit API

You can only invoke ServiceOrderProcessor one time per Apex transaction. If you pass a set of IDs to `sendOrder` or `sendOrderAsync`, the maximum set size is 5. This example uses a batch job to work around this limitation.

In this example, if you have 100 orders in Draft status, the code creates one batch job with 100 executions, because only one record is processed per execution.

```apex
//Batch Apex class
global class COABatchClass implements Database.batchable<sObject>, Database.AllowsCallouts, Database.Stateful{
   final String DRAFT_STATUS = 'Draft';
   global final String query =
      'select Id, CHANNEL_ORDERS__Service_Order_Status__c ' +
      ' from CHANNEL_ORDERS__Service_Order__c where CHANNEL_ORDERS__Service_Order_Status__c =: DRAFT_STATUS';

   global Database.QueryLocator start(Database.BatchableContext BC){
      return Database.getQueryLocator(query);
   }

   global void execute(Database.BatchableContext info, List<CHANNEL_ORDERS__Service_Order__c> scope){
       for(CHANNEL_ORDERS__Service_Order__c s : scope){
         CHANNEL_ORDERS.ServiceOrderProcessor.sendOrder(s.Id);
         }
   }
   global void finish(Database.BatchableContext BC){}
}

//Batch call
Id batchInstanceId = Database.executeBatch(new COABatchClass(), 1);
```

