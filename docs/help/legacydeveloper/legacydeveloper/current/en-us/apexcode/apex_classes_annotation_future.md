---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: c9382dbaf53ba1a5d1336be092706d1e8d2446a5ddfa27fa381ebaf0be26732a
title: Future Annotation
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexcode/apex_classes_annotation_future.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_classes_annotation_future.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: 016fae54087e345a6aeef750bb4f18ea914854630643ddfafe5aa4c3c0164d84
description: Use the Future annotation to identify methods that run asynchronously. A future method runs when Salesforce has available resources.
---
# Future Annotation

Use the Future annotation to identify methods that run asynchronously. A future method runs when Salesforce has available resources.

![Important](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/images/icon_note_important.png)

#### Important

Salesforce now recommends that you use Queueable Apex instead of Apex future methods. Queueables have the same use cases as future methods but offer extra benefits, including job IDs, support for non-primitive types, and job chaining.

See [Queueable Apex](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_queueing_jobs.htm "Take control of your asynchronous Apex processes by using the Queueable interface. Salesforce recommends that you use Queueable Apex instead of Apex future methods. Queueables have the same use cases as future methods but offer extra benefits, including job IDs, support for non-primitive types, and job chaining.").

For example, you can use the Future annotation when making an asynchronous web service callout to an external service. Without the annotation, the web service callout is made from the same thread that is running the Apex code. Then no additional processing can occur until the callout is complete (synchronous processing).

Methods with the Future annotation must be static methods, and can only return a void type. The specified parameters must be primitive data types, arrays of primitive data types, or collections of primitive data types. Methods with the Future annotation can’t take sObjects or objects as arguments.

To make a method in a class execute asynchronously, define the method with the Future annotation. For example:

public with sharing class MyFutureClass {

    @Future 
    static void myMethod(String a, Integer i) {
        System.debug('Method called with: ' + a + ' and ' + i);
        // Perform long-running code
    }
}

To allow callouts in a Future method, specify (callout\=true). The default is (callout\=false), which prevents a method from making callouts.

The following snippet shows how to specify that a method executes a callout:

@Future (callout\=true)
public static void doCalloutFromFuture() {
    //Add code to perform callout
}

## Future Method Considerations

- Remember that any method that uses the Future annotation requires special consideration because the method doesn’t necessarily execute in the same order that it’s called in.
- Methods with the Future annotation can’t be used in Visualforce controllers in either getMethodName or setMethodName methods, nor in the constructor.
- You can’t call a method annotated with Future from a method that also has the Future annotation. Nor can you call a trigger from an annotated method that calls another annotated method.

- [← Previous](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_classes_annotation_deprecated.htm "Deprecated Annotation")
- [Next →](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_classes_annotation_IntegrationTest.htm "IntegrationTest Annotation (Developer Preview)")