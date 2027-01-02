---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9a437e93ad7d8d74d97d855935f704d784c38f8fc7287bb1603d43e3a0d5fc6d
title: QuickActionResult Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-quickaction/quickactionresult/apex-class-quickaction-quickactionresult.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-class-quickaction-quickactionresult.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f4e59eb289e0998d97b2fa5a059685e5e38617b548f96c8f1a4011f39f5458bd
products:
  - Salesforce Platform
---

# QuickActionResult Class

After you initiate a quick action with the `QuickAction` class, use the `QuickActionResult` class for processing action results.

## Namespace

[QuickAction](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-quickaction.md)

**See Also**  


-   [QuickAction Class](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/quickaction/apex-class-system-quickaction.md)

## QuickActionResult Methods

The following are methods for `QuickActionResult`. All are instance methods.

-   **[getErrors()](#geterrors)**  


    If an error occurs, an array of one or more database error objects, along with error codes and descriptions, is returned.

-   **[getIds()](#getids)**  


    The IDs of the QuickActions being processed.

-   **[getSuccessMessage()](#getsuccessmessage)**  


    Returns the success message associated with the quick action.

-   **[isCreated()](#iscreated)**  


    Returns `true` if the action is created; otherwise, `false`.

-   **[isSuccess()](#issuccess)**  


    Returns `true` if the action completes successfully; otherwise, `false`.


### getErrors()

If an error occurs, an array of one or more database error objects, along with error codes and descriptions, is returned.

#### Signature

`public List<Database.Error> getErrors()`



#### Return Value

Type: [List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md#list-class)\<[Database.Error](https://developer.salesforce.com/docs/platform/apex-ref/ns-database/error/apex-methods-system-database-error.md#error-class)>

### getIds()

The IDs of the QuickActions being processed.

#### Signature

`public List<Id> getIds()`



#### Return Value

Type: [List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md#list-class)\<[Id](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/id/apex-methods-system-id.md#id-class)>

### getSuccessMessage()

Returns the success message associated with the quick action.

#### Signature

`public String getSuccessMessage()`



#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### isCreated()

Returns `true` if the action is created; otherwise, `false`.

#### Signature

`public Boolean isCreated()`



#### Return Value

Type: [Boolean](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/boolean/apex-methods-system-boolean.md#boolean-class)

### isSuccess()

Returns `true` if the action completes successfully; otherwise, `false`.

#### Signature

`public Boolean isSuccess()`



#### Return Value

Type: [Boolean](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/boolean/apex-methods-system-boolean.md#boolean-class)

