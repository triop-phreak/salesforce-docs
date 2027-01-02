---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5134ab65842b2ad91454320e42c9d116d1611b5eb0bf9d043411506f0cd2bb0c
title: Callable Interface
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-system/callable/apex-interface-system-callable.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-interface-system-callable.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 820fa2108f09baef6e94639fd76f2770c558771ed57cacdd40904a9325ab5d10
products:
  - Salesforce Platform
---

# Callable Interface

Enables developers to use a common interface to build loosely coupled integrations between Apex classes or triggers, even for code in separate packages. Agreeing upon a common interface enables developers from different companies or different departments to build upon one another’s solutions. Implement this interface to enable the broader community, which might have different solutions than the ones you had in mind, to extend your code’s functionality.

**note:** This interface is not an analog of the Java Callable interface, which is used for asynchronous invocation. Don’t confuse the two.

## Namespace

[System](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-system.md)

## Usage

To implement the `Callable` interface, you need to write only one method: `call(String action, Map<String, Object> args)`.

In code that utilizes or tests an implementation of `Callable`, cast an instance of your type to `Callable`.

This interface is not intended to replace defining more specific interfaces. Rather, the `Callable` interface allows integrations in which code from different classes or packages can use common base types.

-   **[Callable Methods](#callable-methods)**  

-   **[Callable Example Implementation](#callable-example-implementation)**  


## Callable Methods

The following are methods for `Callable`.

-   **[call(action, args)](#callaction-args)**  


    Provides functionality that other classes or packages can utilize and build upon.


### call(action, args)

Provides functionality that other classes or packages can utilize and build upon.

#### Signature

`public Object call(String action, Map<String,Object> args)`



#### Parameters

-   **_action_**: Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class) The behavior for the method to exhibit.
-   **_args_**: Type: [Map](https://developer.salesforce.com/docs/platform/apex-ref/references/map/apex-methods-system-map.md#map-class)\<[String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class),Object\> Arguments to be used by the specified action.

#### Return Value

Type:

Object The result of the method invocation.

## Callable Example Implementation

This class is an example implementation of the `System.Callable` interface.


```apex
public with sharing class Extension implements Callable {

   // Actual method
   String concatStrings(String stringValue) {
     return stringValue + stringValue;
   }

   // Actual method
   Decimal multiplyNumbers(Decimal decimalValue) {
     return decimalValue * decimalValue;
   }

   // Dispatch actual methods
   public Object call(String action, Map<String, Object> args) {
     switch on action {
       when 'concatStrings' {
         return this.concatStrings((String)args.get('stringValue'));
       }
       when 'multiplyNumbers' {
         return this.multiplyNumbers((Decimal)args.get('decimalValue'));
       }
       when else {
        throw new ExtensionMalformedCallException('Method not implemented');
       }
     }
   }

   public with sharing class ExtensionMalformedCallException extends Exception {}
}
```

The following test code illustrates how calling code utilizes the interface to call a method.


```java
@IsTest
private with sharing class ExtensionCaller {

   @IsTest
   private static void givenConfiguredExtensionWhenCalledThenValidResult() {

      // Given
      String extensionClass = 'Extension'; // Typically set via configuration
      Decimal decimalTestValue = 10;

      // When
      Callable extension = 
         (Callable) Type.forName(extensionClass).newInstance();
      Decimal result = (Decimal) 
         extension.call('multiplyNumbers', new Map<String, Object> { 
            'decimalValue' => decimalTestValue
         });

      // Then
      Assert.areEqual(100, result);
   }
}
```

**See Also**  


-   [*Apex Developer Guide*: Classes and Casting](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-classes-casting.html)

