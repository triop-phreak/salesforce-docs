---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3e6119a35896f071622c40d7d3251742b873438774e9df6903436f87e1f59628
title: Retail Order Save Customization Use Cases
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-api/guides/retail-api/apex-api/retail-order-ui-customization/retail-order-apex-save-customization.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-api/guide/retail-order-apex-save-customization.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 288d3ea77c82e8076a18e2d2689d0d1ef06d95c56cf9e95cdec0ed19ef282051
products:
  - Consumer Goods
---

# Retail Order Save Customization Use Cases

Here are the different Apex customization use cases for the retail order save process.

## Change a managed package sObject field value

Here’s a sample Apex class that modifies the custom field text of an order.


```nolang
global class RetailOrderSampleSaveCustomization implements System.Callable {
  public Object call(String m, Map<String, Object> params) {
    // Get the RE_Order instance
    cgcloud.RE_Order orderWrapper = (cgcloud.RE_Order) params.get('order');

    // Update the Order__c SObject field
    cgcloud__Order__c order = (cgcloud__Order__c) orderWrapper.getOrder()
      .getRecord();
    // Customer_Order_Id__c field is part of the cgcloud managed package.
    order.cgcloud__Customer_Order_Id__c = 'customer-order-id';

    // Get the First Order_Item__c and update its Custom__c field value
    cgcloud__Order_Item__c orderItem = (cgcloud__Order_Item__c) orderWrapper.getOrderItems()[0]
      .getRecord();
    // Custom__c is a custom field created by the customer.
    orderItem.Custom__c = 'My New custom text';

    return null;
  }
}
```

## Add a custom sObject

Here’s a sample Apex class that adds an additional sObject record to the order that is saved.


```nolang
global class RetailOrderSaveCustomization implements System.Callable {
  public Object call(String m, Map<String, Object> params) {
    // Get the RE_Order instance
    cgcloud.RE_Order orderWrapper = (cgcloud.RE_Order) params.get('order');

    // Get the Order__c SObject
    cgcloud__Order__c order = (cgcloud__Order__c) orderWrapper.getOrder()
      .getRecord();

    /**
     * MyCustomSObject__c is a custom object and it has a Custom__c field.
     * Use append method so that this new SObject will be created as part of the order save process.
     */
    MyCustomSObject__c mySObject = new MyCustomSObject__c();
    mySObject.Custom__c = order.cgcloud__Customer_Order_Id__c;
    cgcloud.RE_Order.Record myRecordWrapper = orderWrapper.append(mySObject);

    return null;
  }
}
```

**note:** The `RE_Order` class ensures that all the order-related sObjects are committed in an all-or-none fashion while encapsulating all operations in a transaction.

## Add a custom sObject and define a parent-child relationship

Here’s a sample Apex class that adds a custom sObject and relates it to the parent sObject.


```nolang
global class RetailOrderSaveCustomization implements System.Callable {
  public Object call(String m, Map<String, Object> params) {
    cgcloud.RE_Order orderWrapper = (cgcloud.RE_Order) params.get('order');
    cgcloud__Order__c order = (cgcloud__Order__c) orderWrapper.getOrder().getRecord();

    // Append a new SObject to be saved
    MyCustomSObject__c mySObject = new MyCustomSObject__c();
    cgcloud.RE_Order.Record myRecordWrapper = orderWrapper.append(mySObject);

    // Add relationship to the Order__c record
    orderWrapper.addRelationship(
      myRecordWrapper,
      MyCustomSObject__c.Order__c,
      orderWrapper.getOrder()
    );

    // Append an additional Child SObject
    MyChildSObject__c myChildSObject = new MyChildSObject__c();
    cgcloud.RE_Order.Record myChildRecordWrapper = orderWrapper.append(
      myChildSObject
    );

    // Relate the child object to the custom object
    orderWrapper.addRelationship(
      myChildRecordWrapper,
      MyChildSObject__c.MyCustomSObject__c,
      myRecordWrapper
    );

    return null;
  }
}
```

## Save custom data in the retail UI

Here’s a sample Apex class that saves the custom data along with the order data. In your callable class, you can access the custom state that was set as part of the order state.


```nolang
global class RetailOrderSaveCustomization implements System.Callable {
  public Object call(String m, Map<String, Object> params) {
    // Get the RE_Order instance
    cgcloud.RE_Order orderWrapper = (cgcloud.RE_Order) params.get('order');

    // Get the custom data serialized data
    String payloadString = (String) params.get('customState');

    if (payloadString != null && payloadString != '') {
      Map<String, Object> customPayload = (Map<String, Object>) JSON.deserializeUntyped(
        payloadString
      );

      // Append a new SObject to be saved
      MyCustomSObject__c mySObject = new MyCustomSObject__c();
      mySObject.Custom__c = (String) customPayload.get('Custom__c');
      mySObject.Duration__c = (Integer) customPayload.get('Duration__c');

      if (mySObject.Custom__c != null && mySObject.Duration__c != null) {
        cgcloud.RE_Order.Record myRecordWrapper = orderWrapper.append(
          mySObject
        );

        // Add relationship to the Order__c record
        orderWrapper.addRelationship(
          myRecordWrapper,
          MyCustomSObject__c.Order__c,
          orderWrapper.getOrder()
        );
      }
    }

    return null;
  }
}
```

