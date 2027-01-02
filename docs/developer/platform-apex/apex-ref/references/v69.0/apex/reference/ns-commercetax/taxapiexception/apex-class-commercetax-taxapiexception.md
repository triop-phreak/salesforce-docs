---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d216f7efd64ebb41a6a6cc42b483e3cf68227ad14056b0ecc059eaa90c508aaf
title: TaxApiException Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-commercetax/taxapiexception/apex-class-commercetax-taxapiexception.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-class-commercetax-taxapiexception.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 734e16c7b7cacfda4823a901e46b2cd9010a0cb603f6c0812b8a36852fb6c7be
products:
  - Salesforce Platform
---

# TaxApiException Class

Contains details about any exceptions during the tax calculation process. Extends the `ApexBaseException` class.

## Namespace

[CommerceTax](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-commercetax.md)





-   **[TaxApiException Constructors](#taxapiexception-constructors)**  


    Learn more about the available constructors with the `TaxApiException` class.


## TaxApiException Constructors

Learn more about the available constructors with the `TaxApiException` class.

The `TaxApiException` class includes these constructors.

-   **[TaxApiException(var1, var2)](#taxapiexceptionvar1-var2)**  


    Initializes the `TaxApiException` class using an `Exception` and a string to provide more details about the exception. This constructor is intended for test usage and throws an exception if used outside of the Apex test context.

-   **[TaxApiException(var1)](#taxapiexceptionvar1)**  


    Initializes the `TaxApiException` class using an `Exception`. This constructor is intended for test usage and throws an exception if used outside of the Apex test context.

-   **[TaxApiException()](#taxapiexception)**  


    Initializes the `TaxApiException` class without any initialized parameters. This constructor is intended for test usage and throws an exception if used outside of the Apex test context.


### `TaxApiException(var1, var2)`

Initializes the `TaxApiException` class using an `Exception` and a string to provide more details about the exception. This constructor is intended for test usage and throws an exception if used outside of the Apex test context.

#### Signature

`global TaxApiException(String var1, Exception var2)`



#### Parameters

-   **_var1_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

    Text that provides more information about

    the returned exception.

-   **_var2_**:

    Type: [Exception](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/exception/apex-classes-exception-methods.md)

    An exception denotes an error that disrupts the normal flow of code execution. You can use Apex built-in exceptions or create custom exceptions. All exceptions have common methods.


### `TaxApiException(var1)`

Initializes the `TaxApiException` class using an `Exception`. This constructor is intended for test usage and throws an exception if used outside of the Apex test context.

#### Signature

`global TaxApiException(Exception var1)`



#### Parameters

-   **_var1_**:

    Type: [Exception](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/exception/apex-classes-exception-methods.md)

    An exception denotes an error that disrupts the normal flow of code execution. You can use Apex built-in exceptions or create custom exceptions. All exceptions have common methods.


### `TaxApiException()`

Initializes the `TaxApiException` class without any initialized parameters. This constructor is intended for test usage and throws an exception if used outside of the Apex test context.

#### Signature

`global TaxApiException()`



