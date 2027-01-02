---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 30544f4fd6c3b9decb40f78ca6a81ca0df02d163f6851f430f5cc8c4446a88ff
title: COA_ServiceOrderRecall Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-pkg-exchange/isvforce/guides/apex-class-coa-serviceorderrecall.md
canonical_url: https://developer.salesforce.com/docs/platform/isvforce/guide/apex-class-coa-serviceorderrecall.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 982cfdba7b8fc592a62d3bdd0ce81414bf827bc69d7b52fb8bb47f49f370de87
products:
  - AppExchange
---

# COA_ServiceOrderRecall Class

Recall orders that you’ve submitted to Salesforce Partner Operations.

## Namespace

[CHANNEL_ORDERS](https://developer.salesforce.com/docs/platform/isvforce/guide/apex-namespace-coa.md)

## Usage

The COA_ServiceOrderRecall class contains a single `@InvocableMethod` for recalling orders that have been submitted to Salesforce Partner Operations but haven’t yet been processed. When you recall an order, it’s removed from the processing queue and isn’t activated. When invoking a method defined in this class, include the `CHANNEL_ORDERS` namespace prefix:

```apex
CHANNEL_ORDERS.CLASS.METHOD(ARGS)
```

For details about namespace prefixes or the `@InvocableMethod` annotation, see the [Apex Developer Guide](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/).

## Example

This example receives a list of service orders, recalls them, and returns a list of outputs from the recall operation.

**note:** For brevity, the methods invoked in this example omit the `CHANNEL_ORDERS` namespace prefix. If you use this code in your implementation, you must include the namespace prefix.

```apex
public static void recallOrders(List<Service_Order__c> serviceOrders){
        List<COA_ServiceOrderRecall.COA_ServiceOrderRecallInput> serviceOrderRecallInput = new List<COA_ServiceOrderRecall.COA_ServiceOrderRecallInput>();

        for(Service_Order__c serviceOrder: serviceOrders){
            COA_ServiceOrderRecall.COA_ServiceOrderRecallInput input = new COA_ServiceOrderRecall.COA_ServiceOrderRecallInput();
            input.serviceOrderId = serviceOrder.Id;
            serviceOrderRecallInput.add(input);
        }

        List<COA_ServiceOrderRecall.COA_ServiceOrderRecallOutput> serviceOrderRecallOutputs = COA_ServiceOrderRecall.recall(serviceOrderRecallInput);
        
    for(COA_ServiceOrderRecall.COA_ServiceOrderRecallOutput serviceOrderRecallOutput: serviceOrderRecallOutputs){
        System.debug('Service Order Id: '+serviceOrderRecallOutput.serviceOrderId);
        System.debug('Success?: '+serviceOrderRecallOutput.isSuccess);             
        System.debug('Response Messages: '+serviceOrderRecallOutput.responseMessages);
    }
}
```

