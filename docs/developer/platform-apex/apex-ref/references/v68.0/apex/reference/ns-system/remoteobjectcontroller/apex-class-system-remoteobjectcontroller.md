---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f2d73585cd2b04d09675a367b04259a96f19df98f362f296040ea508d094e22d
title: RemoteObjectController
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-system/remoteobjectcontroller/apex-class-system-remoteobjectcontroller.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-class-system-remoteobjectcontroller.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 73d76563cfc7c469184d0837754017ce7d23b5c08dd4719c1dad2b3e174b3575
products:
  - Salesforce Platform
---

# RemoteObjectController

Use `RemoteObjectController` to access the standard Visualforce Remote Objects operations in your Remote Objects override methods.

## Namespace

[System](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-system.md)

## Usage

`RemoteObjectController` is supported only for use within Remote Objects methods. See *Overriding Default Remote Objects Operations* in the *[Visualforce Developer’s Guide](https://developer.salesforce.com/docs/atlas.en-us.pages.meta/pages/pages_intro.htm)* for examples of how to use `RemoteObjectController` with your Visualforce pages.

## RemoteObjectController Methods

The following are methods for `RemoteObjectController`. All methods are static.

-   **[create(type, fields)](#createtype-fields)**  


    Create a record in the database.

-   **[del(type, recordIds)](#deltype-recordids)**  


    Delete records from the database.

-   **[retrieve(type, fields, criteria)](#retrievetype-fields-criteria)**  


    Retrieve records from the database.

-   **[update(type, recordIds, fields)](#updatetype-recordids-fields)**  


    Update records in the database.


### create(type, fields)

Create a record in the database.

#### Signature

`public static Map<String,Object> create(String type, Map<String,Object> fields)`

#### Parameters

-   **_type_**: Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class) The sObject type on which create is being called.
-   **_fields_**: Type: Map\<[String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class),Object\> The fields and values to set on the new record.

#### Return Value

Type: Map\<[String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class),Object>

The return value is a map that represents the result of the Remote Objects operation. What is returned depends on the results of the call.

-   **Success**: A map that contains a single element with the ID of the record created. For example, `{ id: 'recordId' }`.
-   **Failure**: A map that contains a single element with the error message for the overall operation. For example, `{ error: 'errorMessage' }`.

### del(type, recordIds)

Delete records from the database.

#### Signature

`public static Map<String,Object> del(String type, List<String> recordIds)`

#### Parameters

-   **_type_**: Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class) The sObject type on which delete is being called.
-   **_recordIds_**: Type: List\<[String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class)\> The IDs of the records to be deleted.

#### Return Value

Type: Map\<[String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class),Object>

The return value is a map that represents the result of the Remote Objects operation. What is returned depends on how the method was called and the results of the call.

-   **Single Delete—Success**: A map that contains a single element with the ID of the record that was deleted. For example, `{ id: 'recordId' }`.
-   **Batch Delete—Success**: A map that contains a single element, an array of Map\<String,Object\> elements. Each element contains the ID of a record that was deleted and an array of errors, if there were any, for that record’s individual delete. For example, `{ results: [ { id: 'recordId', errors: ['errorMessage', ...]}, ...] }`.
-   **Single and Batch Delete—Failure**: A map that contains a single element with the error message for the overall operation. For example, `{ error: 'errorMessage' }`.

### retrieve(type, fields, criteria)

Retrieve records from the database.

#### Signature

`public static Map<String,Object> retrieve(String type, List<String> fields, Map<String,Object> criteria)`

#### Parameters

-   **_type_**: Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class) The sObject type on which retrieve is being called.
-   **_fields_**: Type: List\<[String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class)\> The fields to retrieve for each record.
-   **_criteria_**: Type: Map\<[String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class),Object\> The criteria to use when performing the query.

#### Return Value

Type: Map\<[String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class),Object>

The return value is a map that represents the result of the Remote Objects operation. What is returned depends on the results of the call.

-   **Success**: A map that contains the following elements.

    -   `records`: An array of records that match the query conditions.
    -   `type`: A string that indicates the type of the sObject that was retrieved.
    -   `size`: The number of records in the response.
-   **Failure**: A map that contains a single element with the error message for the overall operation. For example, `{ error: 'errorMessage' }`.

### update(type, recordIds, fields)

Update records in the database.

#### Signature

`public static Map<String,Object> update(String type, List<String> recordIds, Map<String,Object> fields)`

#### Parameters

-   **_type_**: Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class) The sObject type on which update is being called.
-   **_recordIds_**: Type: List\<[String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class)\> The IDs of the records to be updated.
-   **_fields_**: Type: Map\<[String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class),Object\> The fields to update, and the value to update each field with.

#### Return Value

Type: Map\<[String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class),Object>

The return value is a map that represents the result of the Remote Objects operation. What is returned depends on how the method was called and the results of the call.

-   **Single Update—Success**: A map that contains a single element with the ID of the record that was updated. For example, `{ id: 'recordId' }`.
-   **Batch Update—Success**: A map that contains a single element, an array of Map\<String,Object\> elements. Each element contains the ID of the record updated and an array of errors, if there were any, for that record’s individual update. For example, `{ results: [ { id: 'recordId', errors: ['errorMessage', ...]}, ...] }`.
-   **Single and Batch Update—Failure**: A map that contains a single element with the error message for the overall operation. For example, `{ error: 'errorMessage' }`.

