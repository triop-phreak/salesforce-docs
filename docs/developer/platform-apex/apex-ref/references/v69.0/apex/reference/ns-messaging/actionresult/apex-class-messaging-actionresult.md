---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3b0940b77f839d4237ad036c46aa363f540c781ca2fb5350835df9ebe066a7ad
title: ActionResult Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-messaging/actionresult/apex-class-messaging-actionresult.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-class-messaging-actionresult.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b5503eb43955a42a8ee0d949d5065a1214cbf94885c1547df3e81150ae0cbd66
products:
  - Salesforce Platform
---

# ActionResult Class

Contains information about the execution of an actionable notification.

## Namespace

[Messaging](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-messaging.md)

## Usage

This `ActionResult` instance represents the successful execution of an actionable notification.


```nolang
Messaging.ActionResult result = 
new Messaging.ActionResult.Builder()
.withSuccess(true)
.withMessage('Action is executed successfully')
.build();

```

This `ActionResult` instance represents the unsuccessful execution of an actionable notification.


```apex
Messaging.ActionResult result = 
new Messaging.ActionResult.Builder()
.withSuccess(false) 
.withMessage('Error updating case')
.withErrorCode(Messaging.ActionError.INTERNAL_ERROR)
.build();
```

-   **[ActionResult Methods](#actionresult-methods)**  


## ActionResult Methods

The following are methods for `ActionResult`.

-   **[getErrorCode()](#geterrorcode)**  


    If an error occurred, returns an object that provides the error code and a description.

-   **[getMessage()](#getmessage)**  


    Returns the success or error message that displays for the user.

-   **[isSuccess()](#issuccess)**  


    Returns `true` if the action executed successfully; otherwise returns `false`.


### `getErrorCode()`

If an error occurred, returns an object that provides the error code and a description.

#### Signature

`public Messaging.ActionError getErrorCode()`



#### Return Value

Type: [Messaging.ActionError](https://developer.salesforce.com/docs/platform/apex-ref/references/actionerror/apex-enum-messaging-actionerror.md)

### `getMessage()`

Returns the success or error message that displays for the user.

#### Signature

`public String getMessage()`



#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### `isSuccess()`

Returns `true` if the action executed successfully; otherwise returns `false`.

#### Signature

`public Boolean isSuccess()`



#### Return Value

Type: [Boolean](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/boolean/apex-methods-system-boolean.md#boolean-class)

