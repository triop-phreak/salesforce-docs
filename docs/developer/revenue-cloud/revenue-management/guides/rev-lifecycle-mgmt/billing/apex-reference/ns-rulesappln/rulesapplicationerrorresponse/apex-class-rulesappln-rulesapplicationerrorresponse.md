---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 58773f9c13dedd6deb4f8419e5649dcec42463b5752b7c68de393993e65296cb
title: RulesApplicationErrorResponse Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/billing/apex-reference/ns-rulesappln/rulesapplicationerrorresponse/apex-class-rulesappln-rulesapplicationerrorresponse.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/apex-class-rulesappln-rulesapplicationerrorresponse.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a6a708bfd14886244a317f8aa0d67870f461fd9fec8a304a1d9242ace945be45
products:
  - Revenue Cloud
---

# RulesApplicationErrorResponse Class

Contains properties to store error details that occurred during the rules application.

## Namespace

[RulesAppln](https://developer.salesforce.com/docs/revenue/revenue-management/apex-namespace-rulesappln.md)

-   **[RulesApplicationErrorResponse Constructors](#rulesapplicationerrorresponse-constructors)**  


    Learn more about the constructors available with the RulesApplicationErrorResponse class.

-   **[RulesApplicationErrorResponse Properties](#rulesapplicationerrorresponse-properties)**  


    Learn more about the properties available with the RulesApplicationErrorResponse class.


## RulesApplicationErrorResponse Constructors

Learn more about the constructors available with the RulesApplicationErrorResponse class.

The `RulesApplicationErrorResponse` class includes these constructors.

-   **[RulesApplicationErrorResponse(errorCode, message)](#rulesapplicationerrorresponseerrorcode-message)**  


    Initializes the RulesApplicationErrorResponse class that stores error details that occurred during the rules application.

-   **[RulesApplicationErrorResponse()](#rulesapplicationerrorresponse)**  


    Initializes an empty instance of the RulesApplicationErrorResponse class.


### `RulesApplicationErrorResponse(errorCode, message)`

Initializes the RulesApplicationErrorResponse class that stores error details that occurred during the rules application.

#### Signature

`public RulesApplicationErrorResponse(String errorCode, String message)`



#### Parameters

**_errorCode_**

Type: String

Error code that identifies the type of error that occurred during the rules application.

**_message_**

Type: String

Error message that describes the error that occurred during the rules application.

### `RulesApplicationErrorResponse()`

Initializes an empty instance of the RulesApplicationErrorResponse class.

#### Signature

`public RulesApplicationErrorResponse()`



## RulesApplicationErrorResponse Properties

Learn more about the properties available with the RulesApplicationErrorResponse class.

The `RulesApplicationErrorResponse` class includes these properties.

-   **[errorCode](#errorcode)**  


    Get the error code that identifies the type of error that occurred during the rules application.

-   **[message](#message)**  


    Get the error message that describes the error that occurred during the rules application.


### `errorCode`

Get the error code that identifies the type of error that occurred during the rules application.

#### Signature

`public String errorCode {get; set;}`



#### Property Value

Type: String

### `message`

Get the error message that describes the error that occurred during the rules application.

#### Signature

`public String message {get; set;}`



#### Property Value

Type: String

