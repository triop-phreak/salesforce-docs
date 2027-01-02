---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 70f12f69f9fecd506cb38b5cc7ca49ae6d560f8d0b0b6990be395c269b7f6aa9
title: RE_Order.DoWork Interface
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-api/guides/retail-api/apex-api/re-order-do-work-interface.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-api/guide/re-order-do-work-interface.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5b4f8ef5dd61db95b477ebd22b8f17b6ef96f65eb9e03981b895f71baf2a0e5c
products:
  - Consumer Goods
---

# RE_Order.DoWork Interface

The `RE_Order.DoWork` Apex interface provides the capability to perform additional work after an order and the related records are committed to the database.

The transaction gets rolled back if there are any errors reported during the `doWork` execution.

## Namespace


```nolang
cgcloud
```

## Example Implementation


```nolang
cgcloud.RE_Order.DoWork;
```

## Supported Methods

## doWork()

Append the work to be executed after the order and its related records are committed to the database.

**API Version:** 59.0

**Signature:** global void doWork()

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

