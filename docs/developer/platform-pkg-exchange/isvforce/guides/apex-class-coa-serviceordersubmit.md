---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 25af98d004fba5e67e411dbd0e53e398bfcd4ce85f0a3091ac481dfdd21b6440
title: COA_ServiceOrderSubmit Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-pkg-exchange/isvforce/guides/apex-class-coa-serviceordersubmit.md
canonical_url: https://developer.salesforce.com/docs/platform/isvforce/guide/apex-class-coa-serviceordersubmit.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 05ef1092bcdac06759d006e2ce613c305956ca9dd394a00faaf0285a66d8de17
products:
  - AppExchange
---

# COA_ServiceOrderSubmit Class

Submit orders to Salesforce Partner Operations for processing and activation.

## Namespace

[CHANNEL_ORDERS](https://developer.salesforce.com/docs/platform/isvforce/guide/apex-namespace-coa.md)

## Usage

The COA_ServiceOrderSubmit class contains a single `@InvocableMethod` for submitting orders to Salesforce Partner Operations. When invoking a method defined in this class, include the `CHANNEL_ORDERS` namespace prefix:

```apex
CHANNEL_ORDERS.CLASS.METHOD(ARGS)
```

For details about namespace prefixes or the `@InvocableMethod` annotation, see the [Apex Developer Guide](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/).

## Example

This example receives a list of service orders, submits them, and returns a list of outputs from the submit operation.

**note:** For brevity, the methods invoked in this example omit the `CHANNEL_ORDERS` namespace prefix. If you use this code in your implementation, you must include the namespace prefix.

```apex
public static void submitOrders(List<Service_Order__c> serviceOrders){
    List<COA_ServiceOrderSubmit.COA_ServiceOrderSubmitInput> serviceOrderSubmitInput = new List<COA_ServiceOrderSubmit.COA_ServiceOrderSubmitInput>();
    
    for(Service_Order__c serviceOrder: serviceOrders){
        COA_ServiceOrderSubmit.COA_ServiceOrderSubmitInput input = new COA_ServiceOrderSubmit.COA_ServiceOrderSubmitInput();
        input.serviceOrderId = serviceOrder.Id;
        serviceOrderSubmitInput.add(input);
    }
    
    List<COA_ServiceOrderSubmit.COA_ServiceOrderSubmitOutput> serviceOrderSubmitOutputs = COA_ServiceOrderSubmit.submit(serviceOrderSubmitInput);
        
    for(COA_ServiceOrderSubmit.COA_ServiceOrderSubmitOutput serviceOrderSubmitOutput: serviceOrderSubmitOutputs){
        System.debug('Service Order Id: '+serviceOrderSubmitOutput.serviceOrderId);
        System.debug('Success?: '+serviceOrderSubmitOutput.isSuccess);             
        System.debug('Response Messages: '+serviceOrderSubmitOutput.responseMessages);
    }
}
```

## Order Status

When you submit a draft order using the COA_ServiceOrderSubmit class, the response tells you if the operation succeeded. The response doesn’t set the status of the related service order record, so the Service_Order_Status__c field remains Draft. If you build an implementation to set the status of submitted orders, we suggest the following logic: if the response includes a success code, set the order status to Received. Otherwise, set the status to Error. For orders with errors, you can store notes from Salesforce Partner Operations in the Error_Comment__c field.

