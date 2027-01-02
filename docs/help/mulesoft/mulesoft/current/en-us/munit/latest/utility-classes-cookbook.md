---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 7b3accac81d90a7d968ece9cabfd736336b40ef5e41fd68bfb5d2c3e632ddf7d
title: Use Utility Classes in MUnit Tests
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/munit/latest/utility-classes-cookbook.md
canonical_url: https://docs.mulesoft.com/munit/latest/utility-classes-cookbook
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 5a14006a7f8dfb00b1e76f6d85d276da553884f8966e39dc51f1715fb0bf3217
description: MuleSoft Documentation Site
products:
  - MUnit
release: "3.7"
latest: true
---
---
product: MUnit
version: 3.7
is-latest-version: true
---

# Use Utility Classes in MUnit Tests

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

![logo acb active](/mulesoft/current/en-us/_/img/icons/anypoint-code-builder.svg "Anypoint Code Builder")Anypoint Code
Builder

![logo studio active](/mulesoft/current/en-us/_/img/icons/studio.svg "Anypoint Studio")Anypoint Studio

Use custom Java utility classes located in `src/test/java` in your MUnit tests through DataWeave or
the Java Module. Export the class package in your `mule-artifact.json` file to make it available
during test execution.

```json
{
  "minMuleVersion": "4.x.x",
  "classLoaderModelLoaderDescriptor": {
    "id": "mule",
    "attributes": {
      "exportedPackages": ["com.example.test"]
    }
  }
}
```

For example, assume that you want to use in an MUnit test a `MyUtilClass.java` class located in
`src/test/java/com/example/`:

MyUtilClass

```java
package com.example.test;

public class Helper {

  public static long getCurrentMillis() {
    return System.currentTimeMillis();
  }

}
```

## Invoke Your Java Class Using DataWeave

To invoke static methods using DataWeave you must add the `java!` prefix to the package name of the
class:

Use a class in DataWeave

```xml
<munit:test name="usingJavaInDW">
    <munit:behavior>
        <set-variable variableName="number" value="#[java!com::example::test::Helper::currentMillis()]" />
    </munit:behavior>
    <munit:execution>
        <flow-ref name="myFlow"/>
    </munit:execution>
</munit:test>
```

## Invoke Your Java Class Using Java Module

To invoke a custom Java class using Java Module:

1.  Ensure that Java Module is in your project:

    Java Module dependency

    ```xml
    <dependency>
        <groupId>org.mule.module</groupId>
        <artifactId>mule-java-module</artifactId>
        <version>${javaModule.version}</version>
        <classifier>mule-plugin</classifier>
        <scope>test</scope>
    </dependency>
    ```

2.  Use any of the Java Module’s operations.  
    For this example, invoke a static method of a class:

    Use a class with the Java Module

    ```xml
    <munit:test name="usingJavaInDW">
        <munit:behavior>
            <set-variable variableName="number" value="#[java!com::example::test::Helper::currentMillis()]" />
        </munit:behavior>
        <munit:execution>
            <flow-ref name="myFlow"/>
        </munit:execution>
    </munit:test>
    ```
