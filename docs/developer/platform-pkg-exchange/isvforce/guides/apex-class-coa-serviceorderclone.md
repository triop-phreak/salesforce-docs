---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f2fb71c9ccd81b14f73feee79afea0722cfa6784149dbb496ead5a1b6f58fe9b
title: COA_ServiceOrderClone Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-pkg-exchange/isvforce/guides/apex-class-coa-serviceorderclone.md
canonical_url: https://developer.salesforce.com/docs/platform/isvforce/guide/apex-class-coa-serviceorderclone.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 64381f8c9120dda8487ec29c1f8c69bc32e25c324bd634d6ee9a910809acc75b
products:
  - AppExchange
---

# COA_ServiceOrderClone Class

Clone an existing order in the org where the Channel Order App (COA) is installed.

**note:** Only fields that you have permission to create are cloned. DML errors can occur if you don’t have sufficient privileges.

## Namespace

[CHANNEL_ORDERS](https://developer.salesforce.com/docs/platform/isvforce/guide/apex-namespace-coa.md)

## Usage

The COA_ServiceOrderClone class contains a single `@InvocableMethod` to clone orders and, optionally, associated line items. When invoking a method defined in this class, include the `CHANNEL_ORDERS` namespace prefix:

```apex
CHANNEL_ORDERS.CLASS.METHOD(ARGS)
```

For details about namespace prefixes or the `@InvocableMethod` annotation, see the [Apex Developer Guide](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/).

## Example

This example receives a list of service orders, clones them, and returns a list of outputs from the clone operation.

**note:** For brevity, the methods invoked in this example omit the `CHANNEL_ORDERS` namespace prefix. If you use this code in your implementation, you must include the namespace prefix.

```apex
public static void cloneOrders(List<Service_Order__c> serviceOrders){
        List<COA_ServiceOrderClone.COA_ServiceOrderCloneInput> serviceOrderCloneInput = new List<COA_ServiceOrderClone.COA_ServiceOrderCloneInput>();

        for(Service_Order__c serviceOrder: serviceOrders){
            COA_ServiceOrderClone.COA_ServiceOrderCloneInput input = new COA_ServiceOrderClone.COA_ServiceOrderCloneInput();
            input.serviceOrderId = serviceOrder.Id;
            input.cloneProducts = true;
            serviceOrderCloneInput.add(input);
        }

        List<COA_ServiceOrderClone.COA_ServiceOrderCloneOutput> serviceOrderCloneOutputs = COA_ServiceOrderClone.clone(serviceOrderCloneInput);
        //Further processing of serviceOrderCloneOutputs
    }
```

