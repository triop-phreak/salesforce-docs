---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 839d6159f824177c787a21a128f2f779e1b0954462f018c014cebd7ca5be2aee
title: compileAndTest()
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/api-soap/guides/api/calls/sforce-api-calls-compileandtest.md
canonical_url: https://developer.salesforce.com/docs/platform/api/guide/sforce-api-calls-compileandtest.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f5c482f40ac006c7dbc8f767417f042c2c1dbf849212c6fe258d4222967106a6
products:
  - Salesforce Platform
---

# `compileAndTest()`

Compile and test your Apex in a single call.

## Syntax

```java
 CompileAndTestResult[] = compileAndTest(CompileAndTestRequest request);
```

## Usage

Use this call to both compile and test the Apex you specify with a single call. Production organizations (not a Developer Edition or Sandbox Edition) must use this call instead of [`compileClasses()`](https://developer.salesforce.com/docs/platform/api/guide/sforce-api-calls-compileclasses.md) or [`compileTriggers()`](https://developer.salesforce.com/docs/platform/api/guide/sforce-api-calls-compiletriggers.md).

This call supports the [DebuggingHeader](https://developer.salesforce.com/docs/platform/api/header/sforce-api-header-debuggingheader.md) and the [SessionHeader](https://developer.salesforce.com/docs/platform/api/header/sforce-api-header-sessionheader.md).

All specified tests must pass, otherwise data is not saved to the database. If this call is invoked in a production organization, the [RunTestsRequest](https://developer.salesforce.com/docs/platform/api/guide/sforce-api-calls-runtests-request.md) property of the [CompileAndTestRequest](https://developer.salesforce.com/docs/platform/api/guide/sforce-api-calls-compileandtest-request.md) is ignored, and all unit tests defined in the organization are run and must pass.

## Sample Code—Java

Note that the following example sets `checkOnly` to `true` so that this class is compiled and tested, but the classes are not saved to the database.



```codesegment
{
    CompileAndTestRequest request;
    CompileAndTestResult result = null;

    String triggerBody = "trigger t1 on Account (before insert){ " +
      "  for(Account a:Trigger.new){ " +
      "   a.description = 't1_UPDATE';}" +
      "}";

    String testClassBody = "@isTest private class TestT1{" +
      "    // Test for the trigger" +
      "    public static testmethod void test1(){" +
      "      Account a  = new Account(name='TEST');" +
      "      insert(a);" +
      "      a = [select id,description from Account where id=:a.id];" +
      "      System.assert(a.description.contains('t1_UPDATE'));" +
      "    }" +
      "    // Test for the class" +
      "    public static testmethod void test2(){" +
      "      String s = C1.method1();" +
      "      System.assert(s=='HELLO');" +
      "    }" +
      "}";

    String classBody = "public class C1{" +
      "    public static String s ='HELLO';" +
      "    public static String method1(){" +
      "      return(s);" +
      "    }" +
      "}";

    request = new CompileAndTestRequest();

    request.setClasses(new String[]{classBody, testClassBody});
    request.setTriggers(new String[]{triggerBody});
    request.setCheckOnly(true);

    try {
        result = apexBinding.compileAndTest(request);
    } catch (RemoteException e) {
        System.out.println("An unexpected error occurred: " + e.getMessage());
    }
    assert (result.isSuccess());
}
```

## Arguments

| Name      | Type                                                                | Description                                                                                          |
| --------- | ------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------- |
| `request` | [CompileAndTestRequest](https://developer.salesforce.com/docs/platform/api/guide/sforce-api-calls-compileandtest-request.md) | A request that includes the Apex and the values for any fields that need to be set for this request. |

## Response

[CompileAndTestResult](https://developer.salesforce.com/docs/platform/api/guide/sforce-api-calls-compileandtest-result.md)
