---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: bdef7854ff0dc47ca9401c94b3d7d9f98bc1ee812eabd1e6adee1f76f23c1a81
title: Write Tests for an Extension Provider
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/salesforce-commerce/guides/write-tests-for-an-extension-provider.md
canonical_url: https://developer.salesforce.com/docs/commerce/salesforce-commerce/guide/write-tests-for-an-extension-provider.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d16ab3a356671c67699f3249915a680e71afb94999467ae2425452d7bff7bfe6
products:
  - B2B Commerce
---
# Write Tests for an Extension Provider

Writing tests for an extension provider is an essential step in the development process. These tests ensure that the functionality of the extension class is working as intended and that any changes made to the class do not break existing functionality. It is a best practice to write tests before writing the actual code to have a clear understanding of the requirements and to have a reliable set of tests in place to verify that the code is working correctly.

In this guide, we describe the process of creating tests for extension providers.

## 1. Testing and Code Coverage

Testing code coverage is a measure of how much of the Apex code in your org has been executed by your test methods. You are required to have at least 75% code coverage for your Apex classes and triggers. When you run your test methods, Salesforce calculates the code coverage and displays it in the Developer Console and the Apex Test Execution page.

Refer to [Testing and Code Coverage](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_code_coverage_intro.htm) for more information.

Consider the following base Apex class and extension provider class.

### Base Apex Class

```java
global virtual class CommerceDX_Inventory {
    global virtual Integer calculateInventory(String webstoreName, String eventName){
        return 10;
    }
}
```

### Extension Provider Class

```java
public class Custom_Inventory extends CommerceDX_Inventory {
    public override Integer calculateInventory(String webstoreName, String eventName) {
        return super.calculateInventory(webstoreName, eventName);
    }
}
```

### Test Apex Class

```java
@isTest
public class Custom_InventoryTest {
    @isTest
    static void testCalculateInventory() {
        String webstoreName = 'myWebstore';
        String eventName = 'dreamforce';
        Integer inventory = new Custom_Inventory().calculateInventory(webstoreName, eventName);
        System.assertEquals(10, inventory, 'Correct inventory calculation for non-blank webstoreName and eventName');
    }
}
```

## 2. Test with the Database

When testing an Apex class that interacts with the database, you can use test data to set up the test context and assert that the class is behaving as expected. Here's an example of an Apex test class that tests an Apex class that interacts with the database.

### Extension Provider Class

```java
public class Custom_InventoryDB extends CommerceDX_Inventory{
    public override Integer calculateInventory(String webstoreName, String eventName) {
        Integer inventory = super.calculateInventory(webstoreName, eventName);
        List<Product2> product = [SELECT ProductCode FROM Product2];
        System.debug(product);
        if(product.size() > 0){
            return inventory;
        }
        return -1;
    }
}
```

### Test Apex Class

```java
@isTest
public class Custom_InventoryDBTest {
    @isTest
    static void testCalculateInventory() {
        String eventName = 'dreamforce';
    	String webstoreName = 'myWebstore';

        // Verify NO DATA before testing
        List<Product2> product = [SELECT ProductCode FROM Product2 WHERE Name =:eventName];
        System.assertEquals(0, product.size());
        Integer inventory = new Custom_InventoryDB().calculateInventory(webstoreName, eventName);
        System.assertEquals(-1, inventory);

        // Create test data
        Product2 testProduct = new Product2(Name ='dreamforce');
        insert testProduct;

        // Verify result after insterting data
        inventory = new Custom_InventoryDB().calculateInventory(webstoreName, eventName);
        product = [SELECT ProductCode FROM Product2 WHERE Name =:eventName];
        System.assertEquals(1, product.size());
        System.assertEquals(10, inventory);
    }
}
```

To verify the test data is not persistent, we can create another test like the following.

```java
@isTest
static void verifyTestDataAreNotPersistent() {
    List<Product2> product = [SELECT ProductCode FROM Product2 WHERE Name =:eventName];
    System.assertEquals(0, product.size());
    Integer inventory = new Custom_InventoryDB().calculateInventory(webstoreName, eventName);
    System.assertEquals(-1, inventory);
}
```

Refer to [the Understanding Test Data](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_testing_data.htm) for more information.

## 3. Mock HTTP callout

Mocking HTTP callout is a feature in Apex that allows you to simulate an HTTP callout in a test method, without actually calling an external service. Mocking the callout is useful for testing Apex code that makes HTTP callouts because it allows you to test the code in isolation, without depending on the availability or behavior of the external service.

### Extension Provider Class

```java
public class Custom_InventoryCallOut extends CommerceDX_Inventory {
    public override Integer calculateInventory(String webstoreName, String eventName) {
        Integer inventory = super.calculateInventory(webstoreName, eventName);
        HttpResponse res = makeCallout();
        if(res.getStatusCode() == 200){
            return 2 * inventory;
        }
        return inventory;
    }
    private HttpResponse makeCallOut() {
        HttpRequest req = new HttpRequest();
        req.setEndpoint('https://example.com/example/test');
        req.setMethod('GET');
        Http h = new Http();
        HttpResponse res = h.send(req);
        return res;
    }
}
```

### HttpCalloutMock Implementation

```java
public class myCallOutMock implements HttpCalloutMock {
    public HttpResponse respond(HttpRequest req) {
        HttpResponse res = new HttpResponse();
        res.setBody('{ "message": "Hello from the mock callout!" }');
        res.setHeader('Content-Type', 'application/json');
        res.setStatusCode(200);
        return res;
    }
}
```

### Test Apex Class

```java
@isTest
public class Custom_InventoryCallOutTest {
    @isTest
    static void testMakeCallout() {
        String eventName = 'dreamforce';
    	String webstoreName = 'myWebstore';
        Test.setMock(HttpCalloutMock.class, new myCalloutMock());
        Integer inventory = new Custom_InventoryCallOut().calculateInventory(webstoreName,eventName);
        System.assertEquals(20, inventory);
    }
}
```

Refer to [Testing HTTP Callouts by Implementing the HttpCalloutMock Interface](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_classes_restful_http_testing_httpcalloutmock.htm) for more information.

## 4. Mock file-based Apex

Refer to [Mock the Base Apex Class](https://developer.salesforce.com/docs/commerce/salesforce-commerce/guide/mock-the-base-apex-class.md) for more information.

## 5. Observing Governor Limit Metrics for a Test

Governor limits are a set of limits enforced by Salesforce to ensure that Apex code doesn't consume too many resources. In an Apex test class, you can use the Test.startTest() and Test.stopTest() methods to set an isolated environment between them so that you can see how your code behaves under different conditions. The Test.startTest() and Test.stopTest() methods also reset side governor limits between them, which are independent of the limits outside of it. Here's an example of how you can observe governor limits in the test:

### Extension Provider Class

```java
public class Custom_InventoryLimit extends CommerceDX_Inventory{
    public override Integer calculateInventory(String webstoreName, String eventName) {
        return [SELECT count() FROM Product2 WHERE Name =:eventName];
    }
}
```

### Test Apex Class

```java
@isTest
public class Custom_InventoryLimitsTest {
    @isTest
    static void testGovernorLimits() {
        // Test env starts
        Test.startTest();

        // Code that you want to test goes here
        String webstoreName = 'myWebstore';
        String eventName = 'dreamforce';

        // Query once through the extension provider class
        Integer count = new Custom_InventoryLimit().calculateInventory(webstoreName, eventName);
        System.assertEquals(Limits.getQueries(), 1);

        // Test env ends
        Test.stopTest();

        // verify governor limits reset to 0 out side of Test suites
        System.assertEquals(Limits.getQueries(), 0);
    }
}
```

In this example, the test class starts the test environment using the `Test.startTest()` method and the code that you want to test goes in between the start and stop test methods. Then, the test class stops the test environment using the `Test.stopTest()` method.

Refer to [Using Limits, startTest, and stopTest](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_testing_tools_start_stop_test.htm) for more information.

After that, the test class checks the governor limits. The `Limits.getQueries()` method returns the number of SOQL queries executed within the test method’s pairs. You can use other methods to check governor limits, including `Limits.getCpuTime()` and `Limits.getLimitContexts()`.

Refer to [Apex Governor Limits](https://developer.salesforce.com/docs/atlas.en-us.salesforce_app_limits_cheatsheet.meta/salesforce_app_limits_cheatsheet/salesforce_app_limits_platform_apexgov.htm) for more information.

## 5.1 Read-only Governor Limits

A read-only class is a class that only performs read operations, such as queries, but does not modify the data. To guarantee that your extension provider class is executed in read-only mode, write a test that checks the DML operation for your Apex class.

### Extension Provider Class

```java
public class Custom_InventoryReadOnly extends CommerceDX_Inventory {
    public override Integer calculateInventory(String webstoreName, String eventName) {
        Product2 testProduct = new Product2(Name ='dreamforce');
        insert testProduct;
        return 0;
    }
}
```

### Apex Class Test

```java
@isTest
public class Custom_InventoryReadOnlyLimitsTest {
    @isTest
    private static void testSOQLQueriesLimitWithReadOnlyClass() {
        String webstoreName = 'myWebstore';
        String eventName = 'TestProduct';
        Integer result = new Custom_InventoryReadOnly().calculateInventory(webstoreName, eventName);
        // Assertion to make sure you don't accidentally write a DML operation in your Apex class!
        System.assertEquals(0,Limits.getDmlStatements(), 'Extension provider class should be read only');
    }
}
```

## Next Steps

Now you that you have written your test code, you can run it on your extension provider class and make any necessary changes.

Refer to [Exception Statements](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_exception_statements.htm) for more information.
