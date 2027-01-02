---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ce67fe2e982d36f92ca631a5d682515a70486a5b1ef40b3ef2f549d9929e24ba
title: Performing DML Operations and Mock Callouts
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-dev/references/v69.0/apex/callouts/apex-callouts-wsdl2apex-testing-dml.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-callouts-wsdl2apex-testing-dml.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6fdd0263c1c2d651fcb9fa509471e56fea766053937310ed52decb5f179d587c
products:
  - Salesforce Platform
---

# Performing DML Operations and Mock Callouts

By default, callouts aren’t allowed after DML operations in the same transaction because DML operations result in pending uncommitted work that prevents callouts from executing. Sometimes, you might want to insert test data in your test method using DML before making a callout. To enable this, enclose the portion of your code that performs the callout within `Test.startTest` and `Test.stopTest` statements. The `Test.startTest` statement must appear before the `Test.setMock` statement. Also, the calls to DML operations must not be part of the `Test.startTest`/`Test.stopTest` block.

DML operations that occur after mock callouts are allowed and don’t require any changes in test methods.

## Performing DML Before Mock Callouts

This example is based on the previous example. The example shows how to use `Test.startTest` and `Test.stopTest` statements to allow DML operations to be performed in a test method before mock callouts. The test method (`testEchoString`) first inserts a test account, calls `Test.startTest`, sets the mock callout mode using `Test.setMock`, calls a method that performs the callout, verifies the mock response values, and finally, calls `Test.stopTest`.



```apex
@IsTest
private with sharing class WebSvcCalloutTest {
    @IsTest
    static void testEchoString() {
        // Perform some DML to insert test data
        Account testAcct = new Account(Name = 'Test Account');
        insert as user testAcct;

        // Call Test.startTest before performing callout
        // but after setting test data.
        Test.startTest();

        // Set mock callout class
        Test.setMock(WebServiceMock.class, new WebServiceMockImpl());

        // Call the method that invokes a callout
        String output = WebSvcCallout.callEchoString('Hello World!');

        // Verify that a fake result is returned
        Assert.areEqual('Mock response', output);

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
