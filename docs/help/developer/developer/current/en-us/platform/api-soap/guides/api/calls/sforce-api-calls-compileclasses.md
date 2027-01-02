---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 145160385a65c39cb57705f46b0945c8a6e65267f450ecb990c8c10ee9d5d05e
title: compileClasses()
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/api-soap/guides/api/calls/sforce-api-calls-compileclasses.md
canonical_url: https://developer.salesforce.com/docs/platform/api/guide/sforce-api-calls-compileclasses.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: df561a405bb7259d493ee20ce92b7e74ba05c46a0e56b18979d4396c36696c8a
products:
  - Salesforce Platform
---

# `compileClasses()`

Compile your Apex in Developer Edition or sandbox organizations.

## Syntax

```java
CompileClassResult[] = compileClasses(string[] classList);
```

## Usage

Use this call to compile Apex classes in Developer Edition or sandbox organizations. Production organizations must use [`compileAndTest()`](https://developer.salesforce.com/docs/platform/api/guide/sforce-api-calls-compileandtest.md).

This call supports the [DebuggingHeader](https://developer.salesforce.com/docs/platform/api/header/sforce-api-header-debuggingheader.md) and the [SessionHeader](https://developer.salesforce.com/docs/platform/api/header/sforce-api-header-sessionheader.md).

## Sample Code—Java



```codesegment
public void compileClassesSample() {
    String p1 = "public class p1 {\n"
      + "public static Integer var1 = 0;\n"
      + "public static void methodA() {\n"
      + " var1 = 1;\n" + "}\n"
      + "public static void methodB() {\n"
      + " p2.MethodA();\n" + "}\n"
      + "}";
    String p2 = "public class p2 {\n"
      + "public static Integer var1 = 0;\n"
      + "public static void methodA() {\n"
      + " var1 = 1;\n" + "}\n"
      + "public static void methodB() {\n"
      + " p1.MethodA();\n" + "}\n"
      + "}";
    CompileClassResult[] r = new CompileClassResult[0];
    try {
        r = apexBinding.compileClasses(new String[]{p1, p2});
    } catch (RemoteException e) {
        System.out.println("An unexpected error occurred: "
          + e.getMessage());
    }
    if (!r[0].isSuccess()) {
        System.out.println("Couldn't compile class p1 because: "
          + r[0].getProblem());
    }
    if (!r[1].isSuccess()) {
        System.out.println("Couldn't compile class p2 because: "
          + r[1].getProblem());
    }
}
```

## Arguments

| Name      | Type                                                                                                                                 | Description                                                                                                  |
| --------- | ------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------ |
| `scripts` | [string](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/primitive_data_types.htm#i1435116) | A request that includes the Apex classes and the values for any fields that need to be set for this request. |

## Response

[CompileClassResult](https://developer.salesforce.com/docs/platform/api/guide/sforce-api-calls-compileandtest-result.md)
