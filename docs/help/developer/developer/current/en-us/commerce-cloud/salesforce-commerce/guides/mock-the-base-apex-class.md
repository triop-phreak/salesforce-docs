---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f2602c6ad42126515082880bea63829596696712bc0ba8782db6736e2e520c2e
title: Mock the Base Apex Class in Tests
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/salesforce-commerce/guides/mock-the-base-apex-class.md
canonical_url: https://developer.salesforce.com/docs/commerce/salesforce-commerce/guide/mock-the-base-apex-class.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6445a0bd6d64ee2e0a58743dd777d1020991f8e2f35602a990b97f52ae7f866e
products:
  - B2B Commerce
---
# Mock the Base Apex Class in Tests

When writing unit tests for an extension provider class, sometimes we want to mock the `super()` method in the extension provider class. However, the Apex test framework does not support mocking objects or methods in a namespace that is different from where test classes are defined. This tutorial provides a workaround to allow us to mock `super()` in the extension provider class. To learn more about Apex’s namespace, refer to [Default Namespaces in Apex](https://developer.salesforce.com/blogs/developer-relations/2012/08/default-namespaces-in-apex) on the Salesforce Developers blog.

The idea is to separate the logic for calling the `super()` default logic so that it can be mocked in the test.

Let’s walk through an example for testing the extension provider class.

Assume we have an extension provider class called `Custom_Inventory` that extends a Base Apex class `CommerceDxSampleapp.CommerceDx_Inventory`.

**note:** The Base Apex Class has its own namespace and is different from the org of the extension provider class.

## Base Apex Class

The base Apex class looks like this:

```java
global virtual class CommerceDxSampleapp.CommerceDx_Inventory {
    global virtual Integer calculateInventoryLevel (String webstoreId, String eventId){
        // Default Logic
        return 0;
    }
}
```

## Extension Provider Class

**note:** The `Custom_Inventory` class belongs to current org's namespace.\_

To create an extension provider, add a class that extends the base Apex class:

```java
public class Custom_Inventory extends CommerceDxSampleapp.CommerceDx_Inventory {
    public override Integer calculateInventoryLevel(String webstoreId, String eventId){
       // Invoke Base Class's default logic
       super.calculateInventoryLevel(webstoreId, eventId);
    }
}
```

## 1. Add "Virtual" to Extension Provider Classes

To make sure that we can mock the default logic, add a method that only calls `super()` and make it overridable by marking it as `virtual`. We also need to mark the class as `virtual`.

```java
public virtual class Custom_Inventory extends CommerceDxSampleapp.CommerceDx_Inventory {
    public override Integer calculateInventoryLevel(String webstoreId, String eventId){
        return callDefault(webstoreId, eventId);
    }

    @TestVisible
    private virtual Integer callDefault(String webstoreId, String eventId){
        // Invoke Base Class's default logic
        return super.calculateInventoryLevel(webstoreId, eventId);
    }
}
```

## 2. Define the Test Class

Next, define the test class. (See [Salesforce Developers](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_testing_unit_tests.htm) to learn how to write an Apex test.)

### MyTestClass

```java
@isTest
public class MyTestClass {
    @isTest
    public static void testCalculateInventory(){

    }
}
```

## 3. Define the Inner Mock Class

Finally, define an inner mock class called `Fake_Custom_Inventory` to override the logic for the `super()` method that belongs to the base Apex class. Then the test method can use the mock class to return the expected result for the `super()` logic.

```java
@isTest
public class MyTestClass {
    @isTest
    public static void testCalculateInventory(){
        Fake_Custom_Inventory fake_Custom_Inventory = new Fake_Custom_Inventory();
        // Assert the result is the same as mocked result defined below
        String webstoreId = 'fakeWebstoreId';
        String eventId = 'fakeEventId';
        System.assertEquals(-1, fake_Custom_Inventory.calculateInventoryLevel(webstoreId, eventId));
    }

    // Create a mock private class in the test class
    private class Fake_Custom_Inventory extends Custom_Inventory{
        public override Integer callDefault(String webstoreId, String eventId) {
            // Return a mocked result for testing
            return -1;
        }
    }
}
```
