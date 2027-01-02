---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ea1470f861caf83eedf3403c983bae6fdb835475ea72b5286708135abed216d6
title: ChangeEventHeader Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-eventbus/changeeventheader/apex-class-eventbus-changeeventheader.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-class-eventbus-changeeventheader.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4b8d114bda2276fa0e6659ea086e42902c0c2c150feb18a71ca440c1b1ab1dc6
products:
  - Salesforce Platform
---

# ChangeEventHeader Class

Contains header fields of Change Data Capture events.

## Namespace

[EventBus](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-eventbus.md)

-   **[ChangeEventHeader Properties](#changeeventheader-properties)**  


**See Also**  


-   [*Change Data Capture Developer Guide*](https://developer.salesforce.com/docs/atlas.en-us.change_data_capture.meta/change_data_capture/cdc_intro.htm)

## ChangeEventHeader Properties

The following are properties for `ChangeEventHeader`.

-   **[changedfields](#changedfields)**  


    A list of the fields that were changed in an update operation, including the `LastModifiedDate` system field. This field is empty for other operations, including record creation. This property is available in Apex saved using API version 47.0 or later.

-   **[changeorigin](#changeorigin)**  


    Only populated for changes done by API apps or from Lightning Experience; empty otherwise. The Salesforce API and the API client ID that initiated the change, if set by the client. Use this field to detect whether your app initiated the change to not process the change again and potentially avoid a deep cycle of changes.

-   **[changetype](#changetype)**  


    The operation that caused the change.

-   **[commitnumber](#commitnumber)**  


    The system change number (SCN) of a committed transaction, which increases sequentially. This field is provided for diagnostic purposes. The field value is not guaranteed to be unique in Salesforce—it is unique only in a single database instance. If your Salesforce org migrates to another database instance, the commit number might not be unique or sequential.

-   **[committimestamp](#committimestamp)**  


    The date and time when the change occurred, represented as the number of milliseconds since January 1, 1970 00:00:00 GMT.

-   **[commituser](#commituser)**  


    The ID of the user that ran the change operation.

-   **[difffields](#difffields)**  


    Contains the names of fields whose values are sent as a unified diff because they contain large text values.

-   **[entityname](#entityname)**  


    The API name of the standard or custom object that the change pertains to. For example, Account or MyObject__c.

-   **[nulledfields](#nulledfields)**  


    Contains the names of fields whose values were changed to null in an update operation. Use this field in Apex change event messages to determine if a field was changed to null in an update and isn’t an unchanged field.

-   **[recordids](#recordids)**  


    One or more record IDs for the changed records. Typically, this field contains one record ID. If in one transaction the same change occurred in multiple records of the same object type during one second, Salesforce merges the change notifications. In this case, Salesforce sends one change event for all affected records and the `recordIds` field contains the IDs for all records that have the same change.

-   **[sequencenumber](#sequencenumber)**  


    The sequence of the change within a transaction. The sequence number starts from 1.

-   **[transactionkey](#transactionkey)**  


    A string that uniquely identifies each Salesforce transaction. You can use this key to identify and group all changes that were made in the same transaction.


### changedfields

A list of the fields that were changed in an update operation, including the `LastModifiedDate` system field. This field is empty for other operations, including record creation. This property is available in Apex saved using API version 47.0 or later.

#### Signature

`public List<String> changedfields {get; set;}`



#### Property Value

Type: List\<[String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)>

### changeorigin

Only populated for changes done by API apps or from Lightning Experience; empty otherwise. The Salesforce API and the API client ID that initiated the change, if set by the client. Use this field to detect whether your app initiated the change to not process the change again and potentially avoid a deep cycle of changes.

#### Signature

`public String changeorigin {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

The format of the `changeOrigin` field value is:


```nolang
com/salesforce/api/<API_Name>/<API_Version>;client=<Client_ID>
```

-   `<API_Name>` is the name of the Salesforce API used to make the data change. It can take one of these values: soap, rest, bulkapi, xmlrpc, oldsoap, toolingsoap, toolingrest, apex, apexdebuggerrest.
-   `<API_Version>` is the version of the API call that made the change and is in the format _XX.X_.
-   `<Client_ID>` is a string that contains the client ID of the app that initiated the change. If the client ID is not set in the API call, `client=<Client_ID>` is not appended to the `changeOrigin` field.

**Example:**


```nolang
com/salesforce/api/soap/49.0;client=Astro
```

The client ID is set in the Call Options header of an API call. For an example on how to set the Call Options header, see:

-   REST API: [Sforce-Call-Options Header](https://developer.salesforce.com/docs/atlas.en-us.api_rest.meta/api_rest/headers_calloptions.htm). (Bulk API also uses the Sforce-Call-Options header. )
-   SOAP API: [CallOptions Header](https://developer.salesforce.com/docs/atlas.en-us.api.meta/api/sforce_api_header_calloptions.htm). (Apex API also uses the CallOptions element.)

### changetype

The operation that caused the change.

#### Signature

`public String changetype {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

Can be one of the following values:

-   CREATE
-   UPDATE
-   DELETE
-   UNDELETE
-   SNAPSHOT (reserved for future use)

For gap events, the change type starts with the GAP\_ prefix.

-   GAP_CREATE
-   GAP_UPDATE
-   GAP_DELETE
-   GAP_UNDELETE

For overflow events, the change type is GAP_OVERFLOW.

### commitnumber

The system change number (SCN) of a committed transaction, which increases sequentially. This field is provided for diagnostic purposes. The field value is not guaranteed to be unique in Salesforce—it is unique only in a single database instance. If your Salesforce org migrates to another database instance, the commit number might not be unique or sequential.

#### Signature

`public Long commitnumber {get; set;}`



#### Property Value

Type: [Long](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/long/apex-methods-system-long.md#long-class)

### committimestamp

The date and time when the change occurred, represented as the number of milliseconds since January 1, 1970 00:00:00 GMT.

#### Signature

`public Long committimestamp {get; set;}`



#### Property Value

Type: [Long](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/long/apex-methods-system-long.md#long-class)

### commituser

The ID of the user that ran the change operation.

#### Signature

`public String commituser {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### difffields

Contains the names of fields whose values are sent as a unified diff because they contain large text values.

#### Signature

`public List<String> difffields {get; set;}`



#### Property Value

Type: List\<String>

**See Also**  


-   [*Change Data Capture Developer Guide*: Sending Data Differences for Fields of Updated Records](https://developer.salesforce.com/docs/atlas.en-us.change_data_capture.meta/change_data_capture/cdc_data_diff.htm)

### entityname

The API name of the standard or custom object that the change pertains to. For example, Account or MyObject__c.

#### Signature

`public String entityname {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### nulledfields

Contains the names of fields whose values were changed to null in an update operation. Use this field in Apex change event messages to determine if a field was changed to null in an update and isn’t an unchanged field.

#### Signature

`public List<String> nulledfields {get; set;}`



#### Property Value

Type: List\<String>

### recordids

One or more record IDs for the changed records. Typically, this field contains one record ID. If in one transaction the same change occurred in multiple records of the same object type during one second, Salesforce merges the change notifications. In this case, Salesforce sends one change event for all affected records and the `recordIds` field contains the IDs for all records that have the same change.

#### Signature

`public List<String> recordids {get; set;}`



#### Property Value

Type: List\<String>

Examples of operations with same changes are:

-   Update of fieldA to valueA in Account records.
-   Deletion of Account records.
-   Renaming or replacing a picklist value that results in updating the field value in all affected records.

The `recordIds` field can contain a wildcard value when a change event message is generated for custom field type conversions that cause data loss. In this case, the `recordIds` value is the three-character prefix of the object, followed by the wildcard character `*`. For example, for accounts, the value is `001*`.

### sequencenumber

The sequence of the change within a transaction. The sequence number starts from 1.

#### Signature

`public Integer sequencenumber {get; set;}`



#### Property Value

Type: [Integer](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/integer/apex-methods-system-integer.md#integer-class)

A lead conversion is an example of a transaction that can have multiple changes. A lead conversion results in the following sequence of changes, all within the same transaction.

1.  Create an account
2.  Create a contact
3.  Create an opportunity
4.  Update a lead

### transactionkey

A string that uniquely identifies each Salesforce transaction. You can use this key to identify and group all changes that were made in the same transaction.

#### Signature

`public String transactionkey {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

