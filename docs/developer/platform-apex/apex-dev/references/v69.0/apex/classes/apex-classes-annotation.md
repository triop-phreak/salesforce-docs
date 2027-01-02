---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 840e7322c40016b508a2b9bbda540d8a97a03bf5d1ab74f7bf698f66671ef976
title: Annotations
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-dev/references/v69.0/apex/classes/apex-classes-annotation.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-classes-annotation.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0917b0316a31e48627d1f64f37f6044967e139815fcc4a70be7d2325f9581f8f
products:
  - Salesforce Platform
---

# Annotations

An Apex annotation modifies the way that a method or class is used, similar to annotations in Java. Annotations are defined with an initial `@` symbol, followed by the appropriate keyword.

To add an annotation to a method, specify it immediately before the method or class definition. For example:



```apex

public with sharing class MyClass {
     @Future
     Public static void myMethod(String a)
     {
          //long-running Apex code
     }
}
```

Apex supports these annotations.

- [`@AfterClass`](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-classes-annotation-afterclass.md)
- [`@AuraEnabled`](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-classes-annotation-auraenabled.md)
- [`@BeforeClass`](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-classes-annotation-beforeclass.md)
- [`@Deprecated`](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-classes-annotation-deprecated.md)
- [`@Future`](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-classes-annotation-future.md)
- [`@IntegrationTest`](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-classes-annotation-integrationtest.md)
- [`@InvocableMethod`](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-classes-annotation-invocablemethod.md)
- [`@InvocableVariable`](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-classes-annotation-invocablevariable.md)
- [`@IsTest`](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-classes-annotation-istest.md)
- [`@JsonAccess`](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-classes-annotation-jsonaccess.md)
- [`@NamespaceAccessible`](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-classes-annotation-namespaceaccessible.md)
- [`@ReadOnly`](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-classes-annotation-readonly.md)
- [`@RemoteAction`](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-classes-annotation-remoteaction.md)
- [`@SuppressWarnings`](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-classes-annotation-suppresswarnings.md)
- [`@TearDown`](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-classes-annotation-teardown.md)
- [`@TestSetup`](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-classes-annotation-testsetup.md)
- [`@TestVisible`](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-classes-annotation-testvisible.md)
- Apex REST annotations:

  - [`@ReadOnly`](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-classes-annotation-readonly.md)
  - [`@RestResource`](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-classes-annotation-rest-resource.md) `(urlMapping='/yourUrl')`, where _yourURL_ is a placeholder value
  - [`@HttpDelete`](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-classes-annotation-http-delete.md)
  - [`@HttpGet`](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-classes-annotation-http-get.md)
  - [`@HttpPatch`](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-classes-annotation-http-patch.md)
  - [`@HttpPost`](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-classes-annotation-http-post.md)
  - [`@HttpPut`](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-classes-annotation-http-put.md)

You can use multiple annotations for the same class or method. Specify each annotation on a separate line immediately before the class or method definition. Some annotations can’t be used together. If applicable, these limitations are documented on the page for the annotation.

- [AfterClass Annotation (Developer Preview)](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-classes-annotation-afterclass.md)


    Use the `AfterClass` annotation to clean up test data shared across methods within an integration test class.

- [AuraEnabled Annotation](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-classes-annotation-auraenabled.md)

- [BeforeClass Annotation (Developer Preview)](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-classes-annotation-beforeclass.md)


    Use the `BeforeClass` annotation to set up test data shared across methods within an integration test class.

- [Deprecated Annotation](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-classes-annotation-deprecated.md)

- [Future Annotation](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-classes-annotation-future.md)


    Use the `Future` annotation to identify methods that run asynchronously. A future method runs when Salesforce has available resources.

- [IntegrationTest Annotation (Developer Preview)](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-classes-annotation-integrationtest.md)


    Use the `IntegrationTest` annotation to mark both classes and methods that are used in integration testing.

- [InvocableMethod Annotation](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-classes-annotation-invocablemethod.md)


    Use the `InvocableMethod` annotation to identify methods that can be run as invocable actions.

- [InvocableVariable Annotation](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-classes-annotation-invocablevariable.md)


    To identify variables used by invocable methods in custom classes, use the `InvocableVariable` annotation.

- [IsTest Annotation](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-classes-annotation-istest.md)


    Use the `@IsTest` annotation to define classes and methods that only contain code used for testing your app.

- [JsonAccess Annotation](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-classes-annotation-jsonaccess.md)


    The `@JsonAccess` annotation defined at Apex class level controls whether instances of the class can be serialized or deserialized. If the annotation restricts the JSON or XML serialization and deserialization, a runtime `JSONException` exception is thrown.

- [NamespaceAccessible Annotation](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-classes-annotation-namespaceaccessible.md)

- [ReadOnly Annotation](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-classes-annotation-readonly.md)

- [RemoteAction Annotation](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-classes-annotation-remoteaction.md)

- [SuppressWarnings Annotation](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-classes-annotation-suppresswarnings.md)


    This annotation does nothing in Apex but can be used to provide information to third-party tools.

- [TestSetup Annotation](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-classes-annotation-testsetup.md)


    Methods defined with the `@TestSetup` annotation are used for creating common test records that are available for all test methods in the class.

- [TearDown Annotation (Developer Preview)](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-classes-annotation-teardown.md)


    Use the `TearDown` annotation to mark a cleanup method that runs after the test completes, regardless of pass or fail.

- [TestVisible Annotation](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-classes-annotation-testvisible.md)
