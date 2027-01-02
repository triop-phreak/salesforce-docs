---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e41dcc1ff928ac7bcfeb6fb49c243066a2168aec3e78262d65c2fcb5bf27ff31
title: RE_Order Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-api/guides/retail-api/apex-api/re-order-class.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-api/guide/re-order-class.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5adc801f6fc67d032b79128a151e9476319ef0069553f21364735c0e1d8d6230
products:
  - Consumer Goods
---

# RE_Order Class

This Apex class provides programmatic access to the retail order sObject, and its related sObjects.

## Namespace


```nolang
cgcloud
```

## Example Implementation


```nolang
cgcloud.RE_Order Order;
```

## Supported Methods

## getOrder()

Returns the `RE_Order.Record` instance with the order contents.

**API Version:** 59.0

**Signature:** global RE_Order.Record getOrder()

**Example**


```nolang
global class RetailOrderSaveCustomization implements System.Callable {
  public Object call(String m, Map<String, Object> params) {
    cgcloud.RE_Order orderWrapper = (cgcloud.RE_Order) params.get('order');
    cgcloud__Order__c order = (cgcloud__Order__c) orderWrapper.getOrder().getRecord();
  
    System.debug(order.Customer_Order_Id__c);
    return null;
  }
}
```

## getOrderItems()

Returns the `List<RE_Order.Record>` instances with order items.

**API Version:** 59.0

**Signature:** global List\<RE_Order.Record> getOrderItems()

**Example**


```nolang
public with sharing class RetailOrderSaveCustomization implements System.Callable {
  public Object call(String m, Map<String, Object> params) {
    cgcloud.RE_Order orderWrapper = (cgcloud.RE_Order) params.get('order');
    cgcloud__Order__c order = (cgcloud__Order__c) orderWrapper.getOrder().getRecord();
    List<cgcloud.RE_Order.Record> orderItemRecords = (List<cgcloud.RE_Order.Record>) orderWrapper.getOrderItems();

    if (orderItemRecords != null) {
      for (cgcloud.RE_Order.Record orderItemRecord : orderItemRecords) {
        cgcloud__Order_Item__c orderItem = (cgcloud__Order_Item__c) orderItemRecord.getRecord();

        System.debug(orderItem.Delivery_Date__c);
      }
    }
  }
}
```

## List\<RE_Order.Record> getOrderItems()

Returns filtered `List<RE_Order.Record>` instances with order items.

**API Version:** 59.0

**Signature:** global List\<RE_Order.Record> getOrderItems(Boolean includeNew, Boolean includeDirty, Boolean includeDeleted)

**Example**


```nolang
global class RetailOrderSaveCustomization implements System.Callable {
  public Object call(String m, Map<String, Object> params) {
    cgcloud.RE_Order orderWrapper = (cgcloud.RE_Order) params.get('order');
    cgcloud__Order__c order = (cgcloud__Order__c) orderWrapper.getOrder().getRecord();
    List<cgcloud.RE_Order.Record> orderItemRecords = (List<cgcloud.RE_Order.Record>) orderWrapper.getOrderItems(
      true,
      true,
      false
    );

    if (orderItemRecords != null) {
      for (cgcloud.RE_Order.Record orderItemRecord : orderItemRecords) {
        cgcloud__Order_Item__c orderItem = (cgcloud__Order_Item__c) orderItemRecord.getRecord();

        System.debug(orderItem.Delivery_Date__c);
      }
    }
    return null;
  }
}
```

## append(SObject record)

Appends a custom sObject record to the `RE_Order` instance. When the order object gets saved, this record is inserted, updated, or deleted, depending on the `RE_Order.Record` instance state.

**API Version:** 59.0

**Signature:** global RE_Order.Record append(SObject record)

**Example**


```nolang
global class RetailOrderSaveCustomization implements System.Callable {
  public Object call(String m, Map<String, Object> params) {
    cgcloud.RE_Order orderWrapper = (cgcloud.RE_Order) params.get('order');
    cgcloud__Order__c order = (cgcloud__Order__c) orderWrapper.getOrder().getRecord();

    // Append a new SObject to be saved
    MyCustomObject__c mySObject = new MyCustomObject__c();
    mySObject.Field1__c = 'test1';
    mySObject.Duration__c = 23;

    cgcloud.RE_Order.Record myRecordWrapper = orderWrapper.append(mySObject);

    // Add a relationship to the Order__c record
    orderWrapper.addRelationship(
      myRecordWrapper,
      MyCustomObject__c.Order__c,
      orderWrapper.getOrder()
    );
    return null;
  }
}
```

## addRelationship(RE_Order.Record child, SObjectField relationField, RE_Order.Record parent)

Notifies the `RE_Order` instance about a relationship between two records.

Avoid using direct DML manipulations for records that are part of the transactional state of an order. During the order save process, the records provided by the `RE_Order` instances use temporary IDs for records that aren’t still in the database. Using the methods provided by the `RE_Order` object ensures that all relationships and IDs are properly resolved before committing.

**API Version:** 59.0

**Signature:** global void addRelationship(RE_Order.Record child, SObjectField relationField, RE_Order.Record parent)

**Example**


```nolang
global class RetailOrderSaveCustomization implements System.Callable {
  public Object call(String m, Map<String, Object> params) {
    cgcloud.RE_Order orderWrapper = (cgcloud.RE_Order) params.get('order');
    cgcloud__Order__c order = (cgcloud__Order__c) orderWrapper.getOrder().getRecord();

    // Append a new SObject to be saved
    MyCustomObject__c mySObject = new MyCustomObject__c();
    mySObject.Field1__c = 'test1';
    mySObject.Duration__c = 23;

    cgcloud.RE_Order.Record myRecordWrapper = orderWrapper.append(mySObject);

    // Add a relationship to the Order__c record
    orderWrapper.addRelationship(
      myRecordWrapper,
      MyCustomObject__c.Order__c,
      orderWrapper.getOrder()
    );
    return null;
  }
}
```

## registerWork(DoWork work)

Adds work to be executed after the order is committed to the database. Use this method to perform additional operations after all the order-related records are correctly committed to the database. For information on the `RE_Order.DoWork` interface methods, see [RE_Order.DoWork Interface](https://developer.salesforce.com/docs/industries/retail-api/guide/re-order-do-work-interface.md)

**API Version:** 59.0

**Signature:** global void registerWork(DoWork work)

**Example**


```nolang
global class RetailOrderSaveCustomization implements System.Callable {
  public class MyAfterCommitWork implements cgcloud.RE_Order.DoWork {
    cgcloud__Order__c m_order = null;

    MyAfterCommitWork(cgcloud__Order__c order) {
      m_order = order;
    }

    // This method will be called after the order and related record
    // changes are committed to the database.
    // If any error is thrown during the execution of doWork, the transaction
    // will be rolled back
    global override void doWork() {
      system.debug('Im here!');
    }
  }

  public Object call(String m, Map<String, Object> params) {
    cgcloud.RE_Order orderWrapper = (cgcloud.RE_Order) params.get('order');
    cgcloud__Order__c order = (cgcloud__Order__c) orderWrapper.getOrder()
      .getRecord();

    orderWrapper.registerWork(new MyAfterCommitWork(order));
    return null;
  }
}
```

