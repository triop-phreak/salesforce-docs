---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e05482072a576c4a3cffb4de58458897dda5b1bc8e5222a2956e3f61bcd44986
title: Performing DML Operations and Mock Callouts
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-dev/references/v68.0/apex/callouts/apex-classes-restful-http-testing-dml.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-classes-restful-http-testing-dml.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4915e26a8a263e1943962b9a592e9071e7c70cb9d55d4b37ac744961ff2345c7
products:
  - Salesforce Platform
---

# Performing DML Operations and Mock Callouts

By default, callouts aren’t allowed after DML operations in the same transaction because DML operations result in pending uncommitted work that prevents callouts from executing. Sometimes, you might want to insert test data in your test method using DML before making a callout. To enable this, enclose the portion of your code that performs the callout within `Test.startTest` and `Test.stopTest` statements. The `Test.startTest` statement must appear before the `Test.setMock` statement. Also, the calls to DML operations must not be part of the `Test.startTest`/`Test.stopTest` block.

DML operations that occur after mock callouts are allowed and don’t require any changes in test methods.

The DML operations support works for all implementations of mock callouts using: the `HttpCalloutMock` interface and static resources (`StaticResourceCalloutMock` or `MultiStaticResourceCalloutMock`). The following example uses an implemented `HttpCalloutMock` interface but you can apply the same technique when using static resources.

## Performing DML Before Mock Callouts

This example is based on the [HttpCalloutMock](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-classes-restful-http-testing-httpcalloutmock.md) example provided earlier. The example shows how to use `Test.startTest` and `Test.stopTest` statements to allow DML operations to be performed in a test method before mock callouts. The test method (`testCallout`) first inserts a test account, calls `Test.startTest`, sets the mock callout mode using `Test.setMock`, calls a method that performs the callout, verifies the mock response values, and finally, calls `Test.stopTest`.





```apex
@IsTest
private with sharing class CalloutClassTest {
    @IsTest
    static void testCallout() {
        // Perform some DML to insert test data
        Account testAcct = new Account(Name = 'Test Account');
        insert as user testAcct;

        // Call Test.startTest before performing callout
        // but after setting test data.
        Test.startTest();

        // Set mock callout class
         Test.setMock(HttpCalloutMock.class, new MockHttpResponseGenerator());

        // Call method to test.
        // This causes a fake response to be sent
        // from the class that implements HttpCalloutMock.
        HttpResponse res = CalloutClass.getInfoFromExternalService();

        // Verify response received contains fake values
        String contentType = res.getHeader('Content-Type');
        Assert.areEqual('application/json', contentType);
        String actualValue = res.getBody();
        String expectedValue = '{"example":"test"}';
        Assert.areEqual(expectedValue, actualValue);
        Assert.areEqual(200, res.getStatusCode());

        Test.stopTest();
    }
}
```

## Asynchronous Apex and Mock Callouts

Similar to DML, asynchronous Apex operations result in pending uncommitted work that prevents callouts from being performed later in the same transaction. Examples of asynchronous Apex operations are calls to future methods, batch Apex, or scheduled Apex. These asynchronous calls are typically enclosed within `Test.startTest` and `Test.stopTest` statements in test methods so that they execute after `Test.stopTest`. In this case, mock callouts can be performed after the asynchronous calls and no changes are necessary. But if the asynchronous calls aren’t enclosed within `Test.startTest` and `Test.stopTest` statements, you’ll get an exception because of uncommitted work pending. To prevent this exception, do either of the following:

- Enclose the asynchronous call within `Test.startTest` and `Test.stopTest` statements.

  

  ```apex
  Test.startTest();
  MyClass.asyncCall();
  Test.stopTest();

  Test.setMock(..); // Takes two arguments
  MyClass.mockCallout();
  ```

- Follow the same rules as with DML calls: Enclose the portion of your code that performs the callout within `Test.startTest` and `Test.stopTest` statements. The `Test.startTest` statement must appear before the `Test.setMock` statement. Also, the asynchronous calls must not be part of the `Test.startTest`/`Test.stopTest` block.

  

  ```apex
  MyClass.asyncCall();

  Test.startTest();
  Test.setMock(..); // Takes two arguments
  MyClass.mockCallout();
  Test.stopTest();

  ```

Asynchronous calls that occur after mock callouts are allowed and don’t require any changes in test methods.

**See Also**

- [_Apex Reference Guide_: Test Class](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_test.htm)
