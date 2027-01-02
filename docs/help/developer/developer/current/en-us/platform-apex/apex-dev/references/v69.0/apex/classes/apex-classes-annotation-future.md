---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6b0f686fcd08f11d3d8a5b7bf8afd02e0982cd5e8c67197e9748b23cbe57d160
title: Future Annotation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-dev/references/v69.0/apex/classes/apex-classes-annotation-future.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-classes-annotation-future.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: fe151c907a3f380a9c68b74fc59d2815aa32a34f47ff429b730245cd7d5f0a07
products:
  - Salesforce Platform
---

# Future Annotation

Use the `Future` annotation to identify methods that run asynchronously. A future method runs when Salesforce has available resources.

**important:** Salesforce now recommends that you use Queueable Apex instead of Apex future methods. Queueables have the same use cases as future methods but offer extra benefits, including job IDs, support for non-primitive types, and job chaining.

See [Queueable Apex](https://developer.salesforce.com/docs/platform/apex-dev/references/invokingapex/apex-queueing-jobs.md).

For example, you can use the `Future` annotation when making an asynchronous web service callout to an external service. Without the annotation, the web service callout is made from the same thread that is running the Apex code. Then no additional processing can occur until the callout is complete (synchronous processing).

Methods with the `Future` annotation must be static methods, and can only return a void type. The specified parameters must be primitive data types, arrays of primitive data types, or collections of primitive data types. Methods with the `Future` annotation can’t take sObjects or objects as arguments.

To make a method in a class execute asynchronously, define the method with the `Future` annotation. For example:



```apex
public with sharing class MyFutureClass {

    @Future
    static void myMethod(String a, Integer i) {
        System.debug('Method called with: ' + a + ' and ' + i);
        // Perform long-running code
    }
}

```

To allow callouts in a `Future` method, specify `(callout=true)`. The default is `(callout=false)`, which prevents a method from making callouts.

The following snippet shows how to specify that a method executes a callout:



```apex
@Future (callout=true)
public static void doCalloutFromFuture() {
    //Add code to perform callout
}
```

## Future Method Considerations

- Remember that any method that uses the `Future` annotation requires special consideration because the method doesn’t necessarily execute in the same order that it’s called in.
- Methods with the `Future` annotation can’t be used in Visualforce controllers in either `get`_MethodName_ or `set`_MethodName_ methods, nor in the constructor.
- You can’t call a method annotated with `Future` from a method that also has the `Future` annotation. Nor can you call a trigger from an annotated method that calls another annotated method.
