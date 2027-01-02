---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f62e018b801533666fbe8453c3859588e369fa300eceaaf0b406634b02409324
title: ActionResult.Builder Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-messaging/actionresult-builder/apex-class-messaging-actionresult-builder.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-class-messaging-actionresult-builder.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6b438411a3504ccd2715f95f5e9822df195980c2e1dfe33c93db7dd729eee4a9
products:
  - Salesforce Platform
---

# ActionResult.Builder Class

Contains methods to build and validate an instance of the `Messaging.ActionResult` class.

## Namespace

[Messaging](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-messaging.md)

## Usage

See the example for the [NotificationActionHandler Interface](https://developer.salesforce.com/docs/platform/apex-ref/references/notificationactionhandler/apex-interface-messaging-notificationactionhandler.md#notificationactionhandler-interface).

-   **[ActionResult.Builder Methods](#actionresultbuilder-methods)**  


## ActionResult.Builder Methods

The following are methods for `ActionResult.Builder`.

-   **[build()](#build)**  


    Validates and returns the action result instance created by using the `ActionResult.Builder` methods.

-   **[withErrorCode(errorCode)](#witherrorcodeerrorcode)**  


    Sets the error message associated with the action error.

-   **[withMessage(message)](#withmessagemessage)**  


    Sets the success or error message associated with the execution of the action.

-   **[withSuccess(success)](#withsuccesssuccess)**  


    Sets a Boolean that informs the user whether the execution of the action was successful (`true`) or not (`false`).


### `build()`

Validates and returns the action result instance created by using the `ActionResult.Builder` methods.

#### Signature

`public Messaging.ActionResult build()`



#### Return Value

Type: [Messaging.ActionResult](https://developer.salesforce.com/docs/platform/apex-ref/references/actionresult/apex-class-messaging-actionresult.md#actionresult-class)

### `withErrorCode(errorCode)`

Sets the error message associated with the action error.

#### Signature

`public Messaging.ActionResult.Builder withErrorCode(Messaging.ActionError errorCode)`



#### Parameters

-   **_errorCode_**:

    Type: [Messaging.ActionError](https://developer.salesforce.com/docs/platform/apex-ref/references/actionerror/apex-enum-messaging-actionerror.md)

    The error message.


#### Return Value

Type: [Messaging.ActionResult.Builder](#actionresultbuilder-class)

### `withMessage(message)`

Sets the success or error message associated with the execution of the action.

#### Signature

`public Messaging.ActionResult.Builder withMessage(String message)`



#### Parameters

-   **_message_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

    The notification message.


#### Return Value

Type: [Messaging.ActionResult.Builder](#actionresultbuilder-class)

### `withSuccess(success)`

Sets a Boolean that informs the user whether the execution of the action was successful (`true`) or not (`false`).

#### Signature

`public Messaging.ActionResult.Builder withSuccess(Boolean success)`



#### Parameters

-   **_success_**:

    Type: [Boolean](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/boolean/apex-methods-system-boolean.md#boolean-class)


#### Return Value

Type: [Messaging.ActionResult.Builder](#actionresultbuilder-class)

