---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a4ce1f243983b3ad39910c8e874d8b9d2a38e4b0893d1bb0325a02a1bb152484
title: StubProvider Interface
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-system/stubprovider/apex-interface-system-stubprovider.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-interface-system-stubprovider.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b21a4c15d92f09d51639b0b7e2465a0593cb623c6535cc8631ffbff24dad646f
products:
  - Salesforce Platform
---

# StubProvider Interface

`StubProvider` is a callback interface that you can use as part of the Apex stub API to implement a mocking framework. Use this interface with the `Test.createStub()` method to create stubbed Apex objects for testing.

## Namespace

[System](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-system.md)

## Usage

The `StubProvider` interface allows you to define the behavior of a stubbed Apex class. The interface specifies a single method that requires implementing: `handleMethodCall()`. You specify the behavior of each method of the stubbed class in the `handleMethodCall()` method.

In your Apex test, you create a stubbed object using the `Test.createStub()` method. When you invoke methods on the stubbed object, `StubProvider.handleMethodCall()` is called, which performs the behavior that you’ve specified for each method.

-   **[StubProvider Methods](#stubprovider-methods)**  


**See Also**  


-   [*Apex Developer Guide*: Build a Mocking Framework with the Stub API](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-testing-stub-api.html)
-   [createStub(parentType, stubProvider)](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/test/apex-methods-system-test.md#createstubparenttype-stubprovider)

## StubProvider Methods

The following are methods for `StubProvider`.

-   **[handleMethodCall(stubbedObject, stubbedMethodName, returnType, listOfParamTypes, listOfParamNames, listOfArgs)](#handlemethodcallstubbedobject-stubbedmethodname-returntype-listofparamtypes-listofparamnames-listofargs)**  


    Use this method to define the behavior of each method of a stubbed class.


### handleMethodCall(stubbedObject, stubbedMethodName, returnType, listOfParamTypes, listOfParamNames, listOfArgs)

Use this method to define the behavior of each method of a stubbed class.

#### Signature

`public Object handleMethodCall(Object stubbedObject, String stubbedMethodName, System.Type returnType, List<System.Type> listOfParamTypes, List<String> listOfParamNames, List<Object> listOfArgs)`



#### Parameters

- _stubbedObject_

    - : Type: Object

      The stubbed object.

- _stubbedMethodName_

    - : Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class)

      The name of the invoked method.

- _returnType_

    - : Type: [System.Type](https://developer.salesforce.com/docs/platform/apex-ref/references/type/apex-methods-system-type.md#type-class)

      The return type of the invoked method.

- _listOfParamTypes_

    - : Type: [List](https://developer.salesforce.com/docs/platform/apex-ref/references/list/apex-methods-system-list.md#list-class)\<[System.Type](https://developer.salesforce.com/docs/platform/apex-ref/references/type/apex-methods-system-type.md#type-class)>

      A list of the parameter types of the invoked method.

- _listOfParamNames_

    - : Type: [List](https://developer.salesforce.com/docs/platform/apex-ref/references/list/apex-methods-system-list.md#list-class)\<[String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class)>

      A list of the parameter names of the invoked method.

- _listOfArgs_

    - : Type: [List](https://developer.salesforce.com/docs/platform/apex-ref/references/list/apex-methods-system-list.md#list-class)\<Object>

      The actual argument values passed into this method at runtime.

#### Return Value

Type: Object

#### Usage

You can use the parameters passed into this method to identify which method on the stubbed object was invoked. Then you can define the behavior for each identified method.

**See Also**  


-   [*Apex Developer Guide*: Build a Mocking Framework with the Stub API](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-testing-stub-api.html)

