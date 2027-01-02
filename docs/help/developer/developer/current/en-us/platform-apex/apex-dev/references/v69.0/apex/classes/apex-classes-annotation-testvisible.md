---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 711da58da1a5152cb0c03018230f78af47a0a785caa297194ef1cb48fede31c1
title: TestVisible Annotation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-dev/references/v69.0/apex/classes/apex-classes-annotation-testvisible.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-classes-annotation-testvisible.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5098e1413841962c0e0fd6c400868194db8fc35a4682665e856a666b73513674
products:
  - Salesforce Platform
---

# TestVisible Annotation

Use the `TestVisible` annotation to allow test methods to access private or protected members of another class outside the test class. These members include methods, member variables, and inner classes. This annotation enables a more permissive access level for running tests only. This annotation doesn’t change the visibility of members if accessed by non-test classes.

With this annotation, you don’t have to change the access modifiers of your methods and member variables to public if you want to access them in a test method. For example, if a private member variable isn’t supposed to be exposed to external classes but it must be accessible by a test method, you can add the `TestVisible` annotation to the variable definition.

This example shows how to annotate a private class member variable and private method with `TestVisible`.



```apex
public with sharing class TestVisibleExample {
    // Private member variable
    @TestVisible private static Integer recordNumber = 1;

    // Private method
    @TestVisible private static void updateRecord(String name) {
        // Do something
    }
}
```

This test class uses the previous class and contains the test method that accesses the annotated member variable and method.



```apex
@IsTest
private with sharing class TestVisibleExampleTest {
    @IsTest static void test1() {
        // Access private variable annotated with TestVisible
        Integer i = TestVisibleExample.recordNumber;
        Assert.areEqual(1, i);

        // Access private method annotated with TestVisible
        TestVisibleExample.updateRecord('RecordName');
        // Perform some verification
    }
}
```
