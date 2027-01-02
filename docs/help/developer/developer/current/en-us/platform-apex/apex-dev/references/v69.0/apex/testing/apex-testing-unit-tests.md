---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 58fabbb287fb84a1a7a99ae448f3d88ecaea5e753a3b79c8d8335c28ed983265
title: What Are Apex Unit Tests?
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-dev/references/v69.0/apex/testing/apex-testing-unit-tests.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-testing-unit-tests.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b73b79bdc0493f712dbdd799f5e8c8305694557f26ac7071be1b8deee0da7e36
products:
  - Salesforce Platform
---

# What Are Apex Unit Tests?

To facilitate the development of robust, error-free code, Apex supports the creation and execution of _unit tests_. Unit tests are class methods that verify whether a particular piece of code is working properly. Unit test methods take no arguments, commit no data to the database, and send no emails. Such methods are flagged with the `@IsTest` annotation in the method definition. Unit test methods must be defined in test classes, that is, classes annotated with `@IsTest`.

For example:



```apex
@IsTest
private with sharing class myClass {
    @IsTest
    static void myTest() {
        // code_block
    }
}
```

Use the `@IsTest` annotation to define classes and methods that only contain code used for testing your application. The `@IsTest` annotation can take multiple modifiers within parentheses and separated by blanks.

**note:** The `@IsTest` annotation on methods is equivalent to the `testMethod` keyword. As best practice, Salesforce recommends that you use `@IsTest` rather than `testMethod`. The `testMethod` keyword may be versioned out in a future release.

This example of a test class contains two test methods.



```apex
@IsTest
private with sharing class MyTestClass {

   // Methods for testing
   @IsTest
   static void test1() {
      // Implement test code
   }

   @IsTest
   static void test2() {
      // Implement test code
   }

}
```

Classes and methods defined as `@IsTest` can be either `private` or `public`. The access level of test classes methods doesn’t matter. You need not add an access modifier when defining a test class or test methods. The default access level in Apex is private. The testing framework can always find the test methods and execute them, regardless of their access level.

Classes defined as `@IsTest` must be top-level classes and can't be interfaces or enums.

Methods of a test class can only be called from a test method or code invoked by a test method; non-test requests can’t invoke it.

This example shows a class to be tested and its corresponding test class. It contains two methods and a constructor.



```apex
public with sharing class TVRemoteControl {
    // Volume to be modified
    Integer volume;
    // Constant for maximum volume value
    static final Integer MAX_VOLUME = 50;

    // Constructor
    public TVRemoteControl(Integer v) {
        // Set initial value for volume
        volume = v;
    }

    public Integer increaseVolume(Integer amount) {
        volume += amount;
        if (volume > MAX_VOLUME) {
            volume = MAX_VOLUME;
        }
        return volume;
    }

    public Integer decreaseVolume(Integer amount) {
        volume -= amount;
        if (volume < 0) {
            volume = 0;
        }
        return volume;
    }

    public static String getMenuOptions() {
        return 'AUDIO SETTINGS - VIDEO SETTINGS';
    }

}
```

This example contains the corresponding test class with four test methods. Each method in the previous class is called. Although there’s sufficient test coverage, the test methods in the test class perform extra testing to verify boundary conditions.



```apex
@IsTest
private with sharing class TVRemoteControlTest {
    @IsTest
    static void testVolumeIncrease() {
        TVRemoteControl rc = new TVRemoteControl(10);
        Integer newVolume = rc.increaseVolume(15);
        Assert.areEqual(25, newVolume);
    }

    @IsTest
    static void testVolumeDecrease() {
        TVRemoteControl rc = new TVRemoteControl(20);
        Integer newVolume = rc.decreaseVolume(15);
        Assert.areEqual(5, newVolume);
    }

    @IsTest
    static void testVolumeIncreaseOverMax() {
        TVRemoteControl rc = new TVRemoteControl(10);
        Integer newVolume = rc.increaseVolume(100);
        Assert.areEqual(50, newVolume);
    }

    @IsTest
    static void testVolumeDecreaseUnderMin() {
        TVRemoteControl rc = new TVRemoteControl(10);
        Integer newVolume = rc.decreaseVolume(100);
        Assert.areEqual(0, newVolume);
    }

    @IsTest
    static void testGetMenuOptions() {
        // Static method call. No need to create a class instance.
        String menu = TVRemoteControl.getMenuOptions();
        Assert.isNotNull(menu);
        Assert.areNotEqual('', menu);
    }
}
```

## Unit Test Considerations

Here are some things to note about unit tests.

- Starting with Salesforce API 28.0, test methods can no longer reside in non-test classes and must be part of classes annotated with `IsTest`. See the [`TestVisible`](https://developer.salesforce.com/docs/platform/apex-dev/references/classes/apex-classes-annotation-testvisible.md) annotation to learn how you can access private class members from a test class.
- Test methods can’t be used to test Web service callouts. Instead, use mock callouts. See [Test Web Service Callouts](https://developer.salesforce.com/docs/platform/apex-dev/references/callouts/apex-callouts-wsdl2apex-testing.md) and [Testing HTTP Callouts](https://developer.salesforce.com/docs/platform/apex-dev/references/callouts/apex-classes-restful-http-testing.md).
- You can’t send email messages from a test method.
- Since test methods don’t commit data created in the test, you don’t have to delete test data upon completion.
- If the value of a static member variable in a test class is changed in a testSetup or test method, the new value isn’t preserved. Other test methods in this class get the original value of the static member variable. This behavior also applies when the static member variable is defined in another class and accessed in test methods.
- For some sObjects that have fields with unique constraints, inserting duplicate sObject records results in an error. For example, inserting CollaborationGroup sObjects with the same names results in an error because CollaborationGroup records must have unique names.
- Tracked changes for a record (FeedTrackedChange records) in Chatter feeds aren't available when test methods modify the associated record. FeedTrackedChange records require the change to the parent record they're associated with to be committed to the database before they're created. Since test methods don't commit data, they don't result in the creation of FeedTrackedChange records. Similarly, field history tracking records can't be created in test methods because they require other sObject records to be committed first. For example, AccountHistory records can’t be created in test methods because Account records must be committed first.
- If your tests include DML, make sure that you don’t exceed the MAX_DML_ROWS limit. See “Miscellaneous Apex Limits” in [Execution Governors and Limits](https://developer.salesforce.com/docs/platform/apex-dev/references/limits/apex-gov-limits.md)

- [Accessing Private Test Class Members](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-testing-testvisible.md)

**See Also**

- [IsTest Annotation](https://developer.salesforce.com/docs/platform/apex-dev/references/classes/apex-classes-annotation-istest.md)
