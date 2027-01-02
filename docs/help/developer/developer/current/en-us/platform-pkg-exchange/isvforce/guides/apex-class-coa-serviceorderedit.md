---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d563158d407ee57c14fcb0ac5f6f335e59c4a9455f87fcf581b12d468b3d9e95
title: COA_ServiceOrderEdit Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-pkg-exchange/isvforce/guides/apex-class-coa-serviceorderedit.md
canonical_url: https://developer.salesforce.com/docs/platform/isvforce/guide/apex-class-coa-serviceorderedit.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9051ccf406405190ba5a12057511684981ace9b5968cfd70eaaa33ee93903d74
products:
  - AppExchange
---

# COA_ServiceOrderEdit Class

Edit orders that you’ve submitted to Salesforce Partner Operations.

## Namespace

[CHANNEL_ORDERS](https://developer.salesforce.com/docs/platform/isvforce/guide/apex-namespace-coa.md)

## Usage

The COA_ServiceOrderEdit class contains a single `@InvocableMethod` for editing orders that have been submitted to Salesforce Partner Operations but haven’t been processed. When invoking a method defined in this class, include the `CHANNEL_ORDERS` namespace prefix:

```apex
CHANNEL_ORDERS.CLASS.METHOD(ARGS)
```

For details about namespace prefixes or the `@InvocableMethod` annotation, see the [Apex Developer Guide](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/).

## Example

This example receives a list of service orders that have been edited, submits them, and returns a list of outputs from the edit operation.

**note:** For brevity, the methods invoked in this example omit the `CHANNEL_ORDERS` namespace prefix. If you use this code in your implementation, you must include the namespace prefix.

```apex
public static void editOrders(List<Service_Order__c> serviceOrders){
    List<COA_ServiceOrderEdit.COA_ServiceOrderEditInput> serviceOrderEditInput = new List<COA_ServiceOrderEdit.COA_ServiceOrderEditInput>();
    
    for(Service_Order__c serviceOrder: serviceOrders){
        COA_ServiceOrderEdit.COA_ServiceOrderEditInput input = new COA_ServiceOrderEdit.COA_ServiceOrderEditInput();
        input.serviceOrderId = serviceOrder.Id;
        serviceOrderEditInput.add(input);
    }
    
    List<COA_ServiceOrderEdit.COA_ServiceOrderEditOutput> serviceOrderEditOutputs = COA_ServiceOrderEdit.edit(serviceOrderEditInput);
        
    for(COA_ServiceOrderEdit.COA_ServiceOrderEditOutput serviceOrderEditOutput: serviceOrderEditOutputs){
        System.debug('Service Order Id: '+serviceOrderEditOutput.serviceOrderId);
        System.debug('Success?: '+serviceOrderEditOutput.isSuccess);             
        System.debug('Response Messages: '+serviceOrderEditOutput.responseMessages);
    }
}
```

