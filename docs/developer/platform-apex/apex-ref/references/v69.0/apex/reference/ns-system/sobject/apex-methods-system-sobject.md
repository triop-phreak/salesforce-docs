---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 02f6bbfed463d2c828caa4b8842180cb1150825c1d639eb6ce1e175313aa4e5d
title: SObject Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-system/sobject/apex-methods-system-sobject.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-methods-system-sobject.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 37122fe67d421aebf57ddddd7d88b01d688119cd0b0012cb7a78d611b626b7f9
products:
  - Salesforce Platform
---

# SObject Class

Contains methods for the sObject data type.

## Namespace

[System](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-system.md)

## Usage

SObject methods are all instance methods: they are called by and operate on an sObject instance such as an account or contact. The following are the instance methods for sObjects.

For more information on sObjects, see [Working with sObjects](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/langcon-apex-sobjects.html).

## SObject Methods

The following are methods for `SObject`. All are instance methods.

-   **[addError(errorMsg)](#adderrorerrormsg)**  


    Marks a trigger record with a custom error message and prevents any DML operation from occurring.

-   **[addError(errorMsg, escape)](#adderrorerrormsg-escape)**  


    Marks a trigger record with a custom error message, specifies if the error message should be escaped, and prevents any DML operation from occurring.

-   **[addError(exceptionError)](#adderrorexceptionerror)**  


    Marks a trigger record with a custom error message and prevents any DML operation from occurring.

-   **[addError(exceptionError, escape)](#adderrorexceptionerror-escape)**  


    Marks a trigger record with a custom exception error message, specifies whether or not the exception error message should be escaped, and prevents any DML operation from occurring.

-   **[addError(fieldName, errorMsg)](#adderrorfieldname-errormsg)**  


    Dynamically add errors to fields of an SObject associated with the specified field name.

-   **[addError(fieldToken, errorMsg)](#adderrorfieldtoken-errormsg)**  


    Dynamically add errors to an SObject instance associated with the specified field.

-   **[addError(fieldName, errorMsg, escape)](#adderrorfieldname-errormsg-escape)**  


    Dynamically add errors to fields of an SObject associated with the specified field name.

-   **[addError(fieldToken, errorMsg, escape)](#adderrorfieldtoken-errormsg-escape)**  


    Dynamically add errors to an SObject instance associated with the specified field.

-   **[clear()](#clear)**  


    Clears all field values

-   **[clone(preserveId)](#clonepreserveid)**  


    Creates a copy of the SObject record.

-   **[clone(preserveId, isDeepClone)](#clonepreserveid-isdeepclone)**  


    Creates a copy of the SObject record.

-   **[clone(preserveId, isDeepClone, preserveReadonlyTimestamps)](#clonepreserveid-isdeepclone-preservereadonlytimestamps)**  


    Creates a copy of the SObject record.

-   **[clone(preserveId, isDeepClone, preserveReadonlyTimestamps, preserveAutonumber)](#clonepreserveid-isdeepclone-preservereadonlytimestamps-preserveautonumber)**  


    Creates a copy of the SObject record.

-   **[get(fieldName)](#getfieldname)**  


    Returns the value for the field specified by _fieldName_, such as `AccountNumber`.

-   **[get(field)](#getfield)**  


    Returns the value for the field specified by the field token `Schema.sObjectField`, such as `Schema.Account.AccountNumber`.

-   **[getCloneSourceId()](#getclonesourceid)**  


    Returns the ID of the entity from which an object was cloned. You can use it for objects cloned through the Salesforce user interface. You can also use it for objects created using the `System.SObject.clone(preserveId, isDeepClone, preserveReadonlyTimestamps, preserveAutonumber)` method, provided that the _preserveId_ parameter wasn’t used or was set to `false`. The `getCloneSourceId()` method can only be used within the transaction where the entity is cloned, as clone information doesn’t persist in subsequent transactions.

-   **[getErrors()](#geterrors)**  


    Returns a list of `Database.Error` objects for an SObject instance. If the SObject has no errors, an empty list is returned.

-   **[getOptions()](#getoptions)**  


    Returns the database.DMLOptions object for the SObject.

-   **[getPopulatedFieldsAsMap()](#getpopulatedfieldsasmap)**  


    Returns a map of populated field names and their corresponding values. The map contains only the fields that have been populated in memory for the SObject instance.

-   **[getSObject(fieldName)](#getsobjectfieldname)**  


    Returns the value for the specified field. This method is primarily used with dynamic DML to access values for external IDs.

-   **[getSObject(field)](#getsobjectfield)**  


    Returns the value for the field specified by the field token `Schema.sObjectField`, such as `Schema.MyObj.MyExternalId`. This method is primarily used with dynamic DML to access values for external IDs.

-   **[getSObjects(fieldName)](#getsobjectsfieldname)**  


    Returns the values for the specified field. This method is primarily used with dynamic DML to access values for associated objects, such as child relationships.

-   **[getSObjects(fieldName)](#getsobjectsfieldname)**  


    Returns the value for the field specified by the field token `Schema.fieldName`, such as `Schema.Account.Contact`. This method is primarily used with dynamic DML to access values for associated objects, such as child relationships.

-   **[getSObjectType()](#getsobjecttype)**  


    Returns the token for this SObject. This method is primarily used with describe information.

-   **[getQuickActionName()](#getquickactionname)**  


    Retrieves the name of a quick action associated with this SObject. Typically used in triggers.

-   **[hasErrors()](#haserrors)**  


    Returns true if an SObject instance has associated errors. The error message can be associated to the SObject instance by using `SObject.addError()`, validation rules, or by other means.

-   **[isClone()](#isclone)**  


    Returns `true` if an entity is cloned from something, even if the entity hasn’t been saved. The method can only be used within the transaction where the entity is cloned, as clone information doesn’t persist in subsequent transactions.

-   **[isSet(fieldName)](#issetfieldname)**  


    Returns information about the queried sObject field. Returns `true` if the sObject field is populated, either by direct assignment or by inclusion in a SOQL query. Returns `false` if the sObject field isn’t set. If an invalid field is specified, an SObjectException is thrown.

-   **[isSet(field)](#issetfield)**  


    Returns information about the queried sObject field. Returns `true` if the sObject field is populated, either by direct assignment or by inclusion in a SOQL query. Returns `false` if the sObject field isn’t set. If an invalid field is specified, an SObjectException is thrown.

-   **[put(fieldName, value)](#putfieldname-value)**  


    Sets the value for the specified field and returns the previous value for the field.

-   **[put(field, value)](#putfield-value)**  


    Sets the value for the field specified by the field token `Schema.sObjectField`, such as `Schema.Account.AccountNumber` and returns the previous value for the field.

-   **[putSObject(fieldName, value)](#putsobjectfieldname-value)**  


    Sets the value for the specified field. This method is primarily used with dynamic DML for setting external IDs. The method returns the previous value of the field.

-   **[putSObject(fieldName, value)](#putsobjectfieldname-value)**  


    Sets the value for the field specified by the token `Schema.SObjectType`. This method is primarily used with dynamic DML for setting external IDs. The method returns the previous value of the field.

-   **[recalculateFormulas()](#recalculateformulas)**  


    **Deprecated as of API version 57.0. Use the `recalculateFormulas()` method in the `System.Formula` class instead.**

-   **[setOptions(DMLOptions)](#setoptionsdmloptions)**  


    Sets the DMLOptions object for the SObject.


### addError(errorMsg)

Marks a trigger record with a custom error message and prevents any DML operation from occurring.

#### Signature

`public Void addError(String errorMsg)`



#### Parameters

-   **_errorMsg_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class)

    The error message to mark the record with.


#### Return Value

Type: Void

#### Usage

When used on `Trigger.new` in `insert` and `update` triggers, and on `Trigger.old` in `delete` triggers, the error message is displayed in the application interface.

See [Triggers](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-triggers.html) and [Trigger Exceptions](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-triggers-exceptions.html).

**note:** This method escapes any HTML markup in the specified error message. The escaped characters are: `\n`, `<`, `>`, `&`, `"`, `\`, `\u2028`, `\u2029`, and `\u00a9`. As a result, HTML markup is not rendered; instead, it is displayed as text in the Salesforce user interface.

When used in Visualforce controllers, the generated message is added to the collection of errors for the page. For more information, see [Validation Rules and Standard Controllers](https://developer.salesforce.com/docs/atlas.en-us.pages.meta/pages/pages_controller_std.htm) in the *Visualforce Developer's Guide*.

#### Example


```apex
Trigger.new[0].addError('bad');
```

### addError(errorMsg, escape)

Marks a trigger record with a custom error message, specifies if the error message should be escaped, and prevents any DML operation from occurring.

#### Signature

`public Void addError(String errorMsg, Boolean escape)`



#### Parameters

-   **_errorMsg_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class)

    The error message to mark the record with.

-   **_escape_**:

    Type: [Boolean](https://developer.salesforce.com/docs/platform/apex-ref/references/boolean/apex-methods-system-boolean.md#boolean-class)

    Indicates whether any HTML markup in the custom error message should be escaped (`true`) or not (`false`). This parameter is ignored in both Lightning Experience and the Salesforce mobile app, and the HTML is always escaped. The escape parameter only applies in Salesforce Classic.


#### Return Value

Type: Void

#### Usage

The escaped characters are: `\n`, `<`, `>`, `&`, `"`, `\`, `\u2028`, `\u2029`, and `\u00a9`. As a result, HTML markup is not rendered; instead, it is displayed as text in the Salesforce user interface.

**warning:** Be cautious if you specify `false` for the _escape_ argument. Unescaped strings displayed in the Salesforce user interface can represent a vulnerability in the system because these strings might contain harmful code. If you want to include HTML markup in the error message, call this method with a `false` escape argument. Make sure that you escape any dynamic content, such as input field values. Otherwise, specify `true` for the escape argument or call [`addError(String errorMsg)`](#adderrorerrormsg) instead.

#### Example


```apex
Trigger.new[0].addError('Fix & resubmit', false);
```

### addError(exceptionError)

Marks a trigger record with a custom error message and prevents any DML operation from occurring.

#### Signature

`public Void addError(Exception exceptionError)`



#### Parameters

-   **_exceptionError_**:

    Type: [System.Exception](https://developer.salesforce.com/docs/platform/apex-ref/references/exception/apex-classes-exception-methods.md)

    An Exception object or a custom exception object that contains the error message to mark the record with.


#### Return Value

Type: Void

#### Usage

When used on `Trigger.new` in `insert` and `update` triggers, and on `Trigger.old` in `delete` triggers, the error message is displayed in the application interface.

See [Triggers](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-triggers.html) and [Trigger Exceptions](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-triggers-exceptions.html).

**note:** This method escapes any HTML markup in the specified error message. The escaped characters are: `\n`, `<`, `>`, `&`, `"`, `\`, `\u2028`, `\u2029`, and `\u00a9`. As a result, HTML markup is not rendered; instead, it is displayed as text in the Salesforce user interface.

When used in Visualforce controllers, the generated message is added to the collection of errors for the page. For more information, see [Validation Rules and Standard Controllers](https://developer.salesforce.com/docs/atlas.en-us.pages.meta/pages/pages_controller_std.htm) in the *Visualforce Developer's Guide*.

#### Example


```apex
public with sharing class MyException extends Exception {}
```

This trigger marks the first record in `Trigger.new` with the exception.


```apex
trigger AddErrorExample on Account (before insert) {
    Trigger.new[0].addError(new MyException('Invalid Id'));
}
```

### addError(exceptionError, escape)

Marks a trigger record with a custom exception error message, specifies whether or not the exception error message should be escaped, and prevents any DML operation from occurring.

#### Signature

`public Void addError(Exception exceptionError, Boolean escape)`



#### Parameters

-   **_exceptionError_**:

    Type: [System.Exception](https://developer.salesforce.com/docs/platform/apex-ref/references/exception/apex-classes-exception-methods.md)

    An Exception object or a custom exception object that contains the error message to mark the record with.

-   **_escape_**:

    Type: [Boolean](https://developer.salesforce.com/docs/platform/apex-ref/references/boolean/apex-methods-system-boolean.md#boolean-class)

    Indicates whether any HTML markup in the custom error message should be escaped (`true`) or not (`false`). This parameter is ignored in both Lightning Experience and the Salesforce mobile app, and the HTML is always escaped. The escape parameter only applies in Salesforce Classic.


#### Return Value

Type: Void

#### Usage

The escaped characters are: `\n`, `<`, `>`, `&`, `"`, `\`, `\u2028`, `\u2029`, and `\u00a9`. As a result, HTML markup is not rendered; instead, it is displayed as text in the Salesforce user interface.

**warning:** Be cautious if you specify `false` for the _escape_ argument. Unescaped strings displayed in the Salesforce user interface can represent a vulnerability in the system because these strings might contain harmful code. If you want to include HTML markup in the error message, call this method with a `false` escape argument. Make sure that you escape any dynamic content, such as input field values. Otherwise, specify `true` for the escape argument or call [`addError(Exception e)`](#adderrorexceptionerror) instead.

#### Example


```apex
public with sharing class MyException extends Exception {}
```

This trigger marks the first record in `Trigger.new` with an unescaped exception message.


```apex
trigger AddErrorEscapeExample on Account (before insert) {
    Trigger.new[0].addError(new MyException('Invalid Id & other issues'), false);
}
```

### addError(fieldName, errorMsg)

Dynamically add errors to fields of an SObject associated with the specified field name.

#### Signature

`public void addError(String fieldName, String errorMsg)`



#### Parameters

-   **_fieldName_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class)

    The field name of the SObject .

-   **_errorMsg_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class)

    The error message to be added. HTML special characters in the error message string are always escaped.


#### Return Value

Type: void

#### Usage

If the field name is an empty string or null, the error is associated with the SObject and not with a specific field.

#### Example


```apex
// Add an error to an SObject field using the addError() method.
Account acct = new Account(name = 'TestAccount');
acct.addError('name', 'error in name field');
// Use the hasErrors() method to verify that the error is added, and then the getErrors() method to validate the error.
Assert.isTrue(acct.hasErrors());
List<Database.Error> errors = acct.getErrors();
Assert.areEqual(1, errors.size());
```

### addError(fieldToken, errorMsg)

Dynamically add errors to an SObject instance associated with the specified field.

#### Signature

`public void addError(Schema.SObjectField fieldToken, String errorMsg`



#### Parameters

-   **_fieldToken_**:

    Type: [Schema.SObjectField](https://developer.salesforce.com/docs/platform/apex-ref/ns-schema/sobjectfield/apex-class-schema-sobjectfield.md#sobjectfield-class)

    The field of the SObject instance.

-   **_errorMsg_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class)

    The error message to be added. HTML special characters in the error message string are always escaped.


#### Return Value

Type: void

#### Usage

Use this method to add errors to the specified field token of a standard or custom object. If `fieldToken`is null, the error is associated with the SObject and not with a specific field.

#### Example


```apex
// Add an error to a field of an SObject instance using the addError() method.
Account acct = new Account(name = 'TestAccount');
Schema.DescribeFieldResult nameDesc = Account.name.getDescribe();
Schema.sObjectField nameField = nameDesc.getSObjectField();
acct.addError(nameField, 'error is name field');
// Use the hasErrors() method to verify that the error is added, and then the getErrors() method to validate the error.
Assert.isTrue(acct.hasErrors());
List<Database.Error> errors = acct.getErrors();
Assert.areEqual(1, errors.size());
```

### addError(fieldName, errorMsg, escape)

Dynamically add errors to fields of an SObject associated with the specified field name.

#### Signature

`public void addError(String fieldName, String errorMsg, Boolean escape)`



#### Parameters

-   **_fieldName_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class)

    The field name of the SObject .

-   **_errorMsg_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class)

    The error message to be added.

-   **_escape_**:

    Type: [Boolean](https://developer.salesforce.com/docs/platform/apex-ref/references/boolean/apex-methods-system-boolean.md#boolean-class)

    Indicates whether any HTML markup in the custom error message should be escaped (`true`) or not (`false`). This parameter is ignored in both Lightning Experience and the Salesforce mobile app, and the HTML is always escaped. The escape parameter only applies in Salesforce Classic.


#### Return Value

Type: void

#### Usage

If the field name is an empty string or null, the error is associated with the SObject and not with a specific field.

The escaped characters are: `\n`, `<`, `>`, `&`, `"`, `\`, `\u2028`, `\u2029`, and `\u00a9`. As a result, HTML markup is not rendered; instead, it is displayed as text in the Salesforce user interface.

**warning:** -   The _escape_ parameter cannot be disabled in Lightning Experience and in the Salesforce mobile app, and will be ignored.
-   Be cautious if you specify `false` for the escape argument. Unescaped strings displayed in the Salesforce user interface can represent a vulnerability in the system because these strings might contain harmful code. If you want to include HTML markup in the error message, call this method with a `false` escape argument. Make sure that you escape any dynamic content, such as input field values. Otherwise, specify `true` for the escape argument or call [`addError(String fieldName, String errorMsg)`](#adderrorfieldname-errormsg) instead.

#### Example


```apex
// Add an error to an SObject field using the addError() method.
Account acct = new Account(name = 'TestAccount');
acct.addError('name', 'error in name field', false);
// Use the hasErrors() method to verify that the error is added, and then the getErrors() method to validate the error.
Assert.isTrue(acct.hasErrors());
List<Database.Error> errors = acct.getErrors();
Assert.areEqual(1, errors.size());
```

### addError(fieldToken, errorMsg, escape)

Dynamically add errors to an SObject instance associated with the specified field.

#### Signature

`public void addError(Schema.SObjectField fieldToken, String errorMsg, Boolean escape)`



#### Parameters

-   **_fieldToken_**:

    Type: [Schema.SObjectField](https://developer.salesforce.com/docs/platform/apex-ref/ns-schema/sobjectfield/apex-class-schema-sobjectfield.md#sobjectfield-class)

    The field of the SObject instance.

-   **_errorMsg_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class)

    The error message to be added.

-   **_escape_**:

    Type: [Boolean](https://developer.salesforce.com/docs/platform/apex-ref/references/boolean/apex-methods-system-boolean.md#boolean-class)

    Indicates whether any HTML markup in the custom error message should be escaped (`true`) or not (`false`). This parameter is ignored in both Lightning Experience and the Salesforce mobile app, and the HTML is always escaped. The escape parameter only applies in Salesforce Classic.


#### Return Value

Type: void

#### Usage

Use this method to add errors to the specified field token of a standard or custom object. If `fieldToken`is null, the error is associated with the SObject and not with a specific field.

The escaped characters are: `\n`, `<`, `>`, `&`, `"`, `\`, `\u2028`, `\u2029`, and `\u00a9`. As a result, HTML markup is not rendered; instead, it is displayed as text in the Salesforce user interface.

**warning:** -   The _escape_ parameter cannot be disabled in Lightning Experience and in the Salesforce mobile app, and will be ignored.
-   Be cautious if you specify `false` for the escape argument. Unescaped strings displayed in the Salesforce user interface can represent a vulnerability in the system because these strings might contain harmful code. If you want to include HTML markup in the error message, call this method with a `false` escape argument. Make sure that you escape any dynamic content, such as input field values. Otherwise, specify `true` for the escape argument or call [`addError(Schema.SObjectField fieldToken, String errorMsg)`](#adderrorfieldtoken-errormsg) instead.

#### Example


```apex
// Add an error to a field of an SObject instance using the addError() method. 
Account acct = new Account(name = 'TestAccount');
Schema.DescribeFieldResult nameDesc = Account.name.getDescribe();
Schema.sObjectField nameField = nameDesc.getSObjectField();
acct.addError(nameField, 'error is name field', false);
// Use the hasErrors() method to verify that the error is added, and then the getErrors() method to validate the error.
Assert.isTrue(acct.hasErrors());
List<Database.Error> errors = acct.getErrors();
Assert.areEqual(1, errors.size());
```

### clear()

Clears all field values

#### Signature

`public Void clear()`



#### Return Value

Type: Void

#### Example


```apex
Account acc = new account(Name = 'Acme');
acc.clear();
Account expected = new Account();
Assert.areEqual(expected, acc);
```

### clone(preserveId)

Creates a copy of the SObject record.

#### Signature

`public SObject clone(Boolean preserveId)`













#### Parameters

-   **_preserveId_**: Type: [Boolean](https://developer.salesforce.com/docs/platform/apex-ref/references/boolean/apex-methods-system-boolean.md#boolean-class) Determines whether the ID of the original object is preserved or cleared in the duplicate. If set to `true`, the ID is copied to the duplicate. The default is `false`, that is, the ID is cleared.

#### Return Value

Type: [SObject](#sobject-class) (of the same type)

#### Usage

**note:** For Apex saved using Salesforce API version 22.0 or earlier, the default value for the _preserveId_ argument is `true`, that is, the ID is preserved.

### clone(preserveId, isDeepClone)

Creates a copy of the SObject record.

#### Signature

`public SObject clone(Boolean preserveId, Boolean isDeepClone)`













#### Parameters

-   **_preserveId_**:

    Type: [Boolean](https://developer.salesforce.com/docs/platform/apex-ref/references/boolean/apex-methods-system-boolean.md#boolean-class)

    Determines whether the ID of the original object is preserved or cleared in the duplicate. If set to `true`, the ID is copied to the duplicate. The default is `false`, that is, the ID is cleared.

-   **_isDeepClone_**:

    Type: [Boolean](https://developer.salesforce.com/docs/platform/apex-ref/references/boolean/apex-methods-system-boolean.md#boolean-class)

    Determines whether the method creates a full copy of the SObject field or just a reference:

    -   If set to `true`, the method creates a full copy of the SObject. All fields on the SObject are duplicated in memory, including relationship fields. Consequently, if you change a field on the cloned SObject, the original SObject isn’t affected.
    -   If set to `false`, the method performs a shallow copy of the SObject fields. All copied relationship fields reference the original SObjects. Consequently, if you change a relationship field on the cloned SObject, the corresponding field on the original SObject is also affected, and vice versa. The default is `false`.

#### Return Value

Type: [SObject](#sobject-class) (of the same type)

#### Usage

**note:** For Apex saved using Salesforce API version 22.0 or earlier, the default value for the _preserveId_ argument is `true`, that is, the ID is preserved.

### clone(preserveId, isDeepClone, preserveReadonlyTimestamps)

Creates a copy of the SObject record.

#### Signature

`public SObject clone(Boolean preserveId, Boolean isDeepClone, Boolean preserveReadonlyTimestamps)`













#### Parameters

-   **_preserveId_**:

    Type: [Boolean](https://developer.salesforce.com/docs/platform/apex-ref/references/boolean/apex-methods-system-boolean.md#boolean-class)

    Determines whether the ID of the original object is preserved or cleared in the duplicate. If set to `true`, the ID is copied to the duplicate. The default is `false`, that is, the ID is cleared.

-   **_isDeepClone_**:

    Type: [Boolean](https://developer.salesforce.com/docs/platform/apex-ref/references/boolean/apex-methods-system-boolean.md#boolean-class)

    Determines whether the method creates a full copy of the SObject field or just a reference:

    -   If set to `true`, the method creates a full copy of the SObject. All fields on the SObject are duplicated in memory, including relationship fields. Consequently, if you change a field on the cloned SObject, the original SObject isn’t affected.
    -   If set to `false`, the method performs a shallow copy of the SObject fields. All copied relationship fields reference the original SObjects. Consequently, if you change a relationship field on the cloned SObject, the corresponding field on the original SObject is also affected, and vice versa. The default is `false`.
-   **_preserveReadonlyTimestamps_**:

    Type: [Boolean](https://developer.salesforce.com/docs/platform/apex-ref/references/boolean/apex-methods-system-boolean.md#boolean-class)

    Determines whether the read-only timestamp fields are preserved or cleared in the duplicate. If set to `true`, the read-only fields `CreatedById`, `CreatedDate`, `LastModifiedById`, and `LastModifiedDate` are copied to the duplicate. The default is `false`, that is, the values are cleared.

    **note:** Audit field values won’t be persisted to the database via DML on the cloned SObject instance.


#### Return Value

Type: [SObject](#sobject-class) (of the same type)

#### Usage

**note:** For Apex saved using Salesforce API version 22.0 or earlier, the default value for the _preserveId_ argument is `true`, that is, the ID is preserved.

### clone(preserveId, isDeepClone, preserveReadonlyTimestamps, preserveAutonumber)

Creates a copy of the SObject record.

#### Signature

`public SObject clone(Boolean preserveId, Boolean isDeepClone, Boolean preserveReadonlyTimestamps, Boolean preserveAutonumber)`













#### Parameters

-   **_preserveId_**:

    Type: [Boolean](https://developer.salesforce.com/docs/platform/apex-ref/references/boolean/apex-methods-system-boolean.md#boolean-class)

    Determines whether the ID of the original object is preserved or cleared in the duplicate.

    If set to `true`, the ID is copied to the duplicate. The default is `false`, that is, the ID is cleared.

-   **_isDeepClone_**:

    Type: [Boolean](https://developer.salesforce.com/docs/platform/apex-ref/references/boolean/apex-methods-system-boolean.md#boolean-class)

    Determines whether the method creates a full copy of the SObject field or just a reference:

    -   If set to `true`, the method creates a full copy of the SObject. All fields on the SObject are duplicated in memory, including relationship fields. Consequently, if you change a field on the cloned SObject, the original SObject isn’t affected.
    -   If set to `false`, the method performs a shallow copy of the SObject fields. All copied relationship fields reference the original SObjects. Consequently, if you change a relationship field on the cloned SObject, the corresponding field on the original SObject is also affected, and vice versa. The default is `false`.
-   **_preserveReadonlyTimestamps_**:

    Type: [Boolean](https://developer.salesforce.com/docs/platform/apex-ref/references/boolean/apex-methods-system-boolean.md#boolean-class)

    Determines whether the read-only timestamp fields are preserved or cleared in the duplicate. If set to `true`, the read-only fields `CreatedById`, `CreatedDate`, `LastModifiedById`, and `LastModifiedDate` are copied to the duplicate. The default is `false`, that is, the values are cleared.

    **note:** Audit field values won’t be persisted to the database via DML on the cloned SObject instance.

-   **_preserveAutonumber_**: Type: [Boolean](https://developer.salesforce.com/docs/platform/apex-ref/references/boolean/apex-methods-system-boolean.md#boolean-class)

    Determines whether auto number fields of the original object are preserved or cleared in the duplicate. If set to `true`, auto number fields are copied to the cloned object. The default is `false`, that is, auto number fields are cleared.


#### Return Value

Type: [SObject](#sobject-class) (of the same type)

#### Usage

**note:** For Apex saved using Salesforce API version 22.0 or earlier, the default value for the _preserveId_ argument is `true`, that is, the ID is preserved.

#### Example


```apex
Account acc = new account(Name = 'Acme', Description = 'Acme Account');
Account clonedAcc = acc.clone(false, false, false, false);
Assert.areEqual(acc, clonedAcc);
```

### get(fieldName)

Returns the value for the field specified by _fieldName_, such as `AccountNumber`.

#### Signature

`public Object get(String fieldName)`



#### Parameters

-   **_fieldName_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class)


#### Return Value

Type: Object

#### Usage

For more information, see [Dynamic SOQL](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-dynamic-soql.html).

#### Example


```apex
Account acc = new account(Name = 'Acme', Description = 'Acme Account');
String description = (String)acc.get('Description');
Assert.areEqual('Acme Account', description);
```

#### Versioned Behavior Changes

In API version 34.0 and later, you must include the namespace name to retrieve a field from a field Map using this method. For example, to get the _account__c_ field in the _MyNamespace_ namespace from a _fields_ field Map, use: `fields.get(‘MyNamespace__account__c’)`.

### get(field)

Returns the value for the field specified by the field token `Schema.sObjectField`, such as `Schema.Account.AccountNumber`.

#### Signature

`public Object get(Schema.sObjectField field)`



#### Parameters

-   **_field_**:

    Type: [Schema.SObjectField](https://developer.salesforce.com/docs/platform/apex-ref/ns-schema/sobjectfield/apex-class-schema-sobjectfield.md#sobjectfield-class)


#### Return Value

Type: Object

#### Usage

For more information, see [Dynamic SOQL](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-dynamic-soql.html).

**note:** Field tokens aren't available for person accounts. If you access `Schema.Account.fieldname`, where *fieldname* is a placeholder value, you get an exception error. Instead, specify the field name as a string.

#### Example


```apex
Account acc = new account(Name = 'Acme', Description = 'Acme Account');
String description = (String)acc.get(Schema.Account.Description);
Assert.areEqual('Acme Account', description);
```

### getCloneSourceId()

Returns the ID of the entity from which an object was cloned. You can use it for objects cloned through the Salesforce user interface. You can also use it for objects created using the `System.SObject.clone(preserveId, isDeepClone, preserveReadonlyTimestamps, preserveAutonumber)` method, provided that the _preserveId_ parameter wasn’t used or was set to `false`. The `getCloneSourceId()` method can only be used within the transaction where the entity is cloned, as clone information doesn’t persist in subsequent transactions.

#### Signature

`public Id getCloneSourceId()`



#### Return Value

Type: [Id](https://developer.salesforce.com/docs/platform/apex-ref/references/id/apex-methods-system-id.md#id-class)

#### Usage

If A is cloned to B, B is cloned to C, and C is cloned to D, then B, C, and D all point back to A as their clone source.

#### Example


```apex
Account acc0 = new Account(Name = 'Acme');
insert as user acc0;
Account acc1 = acc0.clone();
Account acc2 = acc1.clone();
Account acc3 = acc2.clone();
Account acc4 = acc3.clone();
Assert.isNotNull(acc0.Id);
Assert.areEqual(acc0.Id, acc1.getCloneSourceId());
Assert.areEqual(acc0.Id, acc2.getCloneSourceId());
Assert.areEqual(acc0.Id, acc3.getCloneSourceId());
Assert.areEqual(acc0.Id, acc4.getCloneSourceId());
Assert.isNull(acc0.getCloneSourceId());
```

### getErrors()

Returns a list of `Database.Error` objects for an SObject instance. If the SObject has no errors, an empty list is returned.

#### Signature

`public List<Database.Error> getErrors()`



#### Return Value

Type: [List](https://developer.salesforce.com/docs/platform/apex-ref/references/list/apex-methods-system-list.md#list-class)\<[Database.Error](https://developer.salesforce.com/docs/platform/apex-ref/ns-database/error/apex-methods-system-database-error.md#error-class)>

### getOptions()

Returns the database.DMLOptions object for the SObject.

#### Signature

`public Database.DMLOptions getOptions()`



#### Return Value

Type: [Database.DMLOptions](https://developer.salesforce.com/docs/platform/apex-ref/ns-database/dmloptions/apex-methods-system-database-dmloptions.md#dmloptions-class)

#### Example


```apex
Database.DMLOptions dmo = new Database.dmlOptions();
dmo.assignmentRuleHeader.useDefaultRule = true;

Account acc = new Account(Name = 'Acme');
acc.setOptions(dmo);
Database.DMLOptions accDmo = acc.getOptions();
```

### getPopulatedFieldsAsMap()

Returns a map of populated field names and their corresponding values. The map contains only the fields that have been populated in memory for the SObject instance.

#### Signature

`public Map<String,Object> getPopulatedFieldsAsMap()`



#### Return Value

Type: Map\<String,Object>

A map of field names and their corresponding values.

#### Usage

The returned map contains only the fields that have been populated in memory for the SObject instance, which makes it easy to iterate over those fields. A field is _populated_ in memory in these cases.

-   The field has been queried by a SOQL statement, and the field is not null.
-   The field has been explicitly set before the call to the `getPopulatedFieldsAsMap()` method.

Fields on related objects that are queried or set are also returned in the map.

The following example iterates over the map returned by the `getPopulatedFieldsAsMap()` method after a SOQL query.


```apex
Account a = new Account();
a.name = 'TestMapAccount1';
insert as user a;
a = [SELECT Id,Name FROM Account WHERE id=:a.Id WITH USER_MODE];
Map<String, Object> fieldsToValue = a.getPopulatedFieldsAsMap();

for (String fieldName : fieldsToValue.keySet()){
    System.debug('field name is ' + fieldName + ', value is ' + 
        fieldsToValue.get(fieldName));
}

// Example debug statement output:
// DEBUG|field name is Id, value is 001R0000003EPPkIAO
// DEBUG|field name is Name, value is TestMapAccount1

```

This example iterates over the map returned by the `getPopulatedFieldsAsMap()` method after fields on the SObject are explicitly set.


```apex
Account a = new Account();
a.name = 'TestMapAccount2';
a.phone = '123-4567';
insert as user a;
Map<String, Object> fieldsToValue = a.getPopulatedFieldsAsMap();

for (String fieldName : fieldsToValue.keySet()) {
    System.debug('field name is ' + fieldName + ', value is ' + 
        fieldsToValue.get(fieldName));
}

// Example debug statement output:
// DEBUG|field name is Name, value is TestMapAccount2
// DEBUG|field name is Phone, value is 123-4567
// DEBUG|field name is Id, value is 001R0000003EPPpIAO
```

The following example shows how to use the `getPopulatedFieldsAsMap()` method with related objects.


```apex
Account a = new Account();
a.name='TestMapAccount3';
insert as user a;
Contact c = new Contact();
c.firstname='TestContactFirstName';
c.lastName ='TestContactLastName';
c.accountid = a.id;
insert as user c;

c = [SELECT Id, Contact.Firstname, Contact.Account.Name FROM Contact 
        WHERE id=:c.id WITH USER_MODE LIMIT 1];
Map<String, Object> fieldsToValue = c.getPopulatedFieldsAsMap();

// To get the fields on Account, get the Account object 
// and call getMapPopulatedFieldsAsMap() on that object.

a = (Account)fieldsToValue.get('Account');
fieldsToValue = a.getPopulatedFieldsAsMap();

for (String fieldName : fieldsToValue.keySet()) {
    System.debug('field name is ' + fieldName + ', value is ' + 
        fieldsToValue.get(fieldName));
}

// Example debug statement output:
// DEBUG|field name is Id, value is 001R0000003EPPuIAO
// DEBUG|field name is Name, value is TestMapAccount3
```

#### Versioned Behavior Changes

In API version 39.0 and later, getPopulatedFieldsAsMap returns all values set on the SObject, even if values were set after the record was queried. This behavior is dependent on the version of the apex class calling this method and not on the version of the class that generated the SObject. If you query an SObject at API version 20.0, and then call this method in a class with API version 40.0, you will get the full set of fields.

### getSObject(fieldName)

Returns the value for the specified field. This method is primarily used with dynamic DML to access values for external IDs.

#### Signature

`public SObject getSObject(String fieldName)`



#### Parameters

-   **_fieldName_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class)


#### Return Value

Type: [SObject](#sobject-class)

#### Example


```apex
Account acc = new account(Name = 'Acme', Description = 'Acme Account');
insert as user acc;
Contact con = new Contact(Lastname = 'AcmeCon', AccountId = acc.id);
insert as user con;

SObject contactDB = 
    [SELECT Id, AccountId, Account.Name FROM Contact WHERE id = :con.id WITH USER_MODE LIMIT 1];
Account a = (Account)contactDB.getSObject('Account');
Assert.areEqual('Acme', a.name);
```

### getSObject(field)

Returns the value for the field specified by the field token `Schema.sObjectField`, such as `Schema.MyObj.MyExternalId`. This method is primarily used with dynamic DML to access values for external IDs.

#### Signature

`public SObject getSObject(Schema.SObjectField field)`



#### Parameters

-   **_field_**:

    Type: [Schema.SObjectField](https://developer.salesforce.com/docs/platform/apex-ref/ns-schema/sobjectfield/apex-class-schema-sobjectfield.md#sobjectfield-class)


#### Return Value

Type: [SObject](#sobject-class)

#### Usage

If the method references polymorphic fields, a [Name object](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_name.htm) is returned. Use the `TYPEOF` clause in the SOQL SELECT statement to directly get results that depend on the runtime object type referenced by the polymorphic field. See [Working with Polymorphic Relationships in SOQL Queries](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/langcon-apex-soql-polymorphic-relationships.html).

#### Example


```apex
Account acc = new account(name = 'Acme', description = 'Acme Account');
insert as user acc;
Contact con = new contact(lastname = 'AcmeCon', accountid = acc.id);
insert as user con;

Schema.DescribeFieldResult fieldResult = Contact.AccountId.getDescribe();
Schema.SObjectField field = fieldResult.getSObjectField();

SObject contactDB = 
    [SELECT Id, AccountId, Account.Name FROM Contact WHERE id = :con.id WITH USER_MODE LIMIT 1];
Account a = (Account)contactDB.getSObject(field);
Assert.areEqual('Acme', a.name);
```

### getSObjects(fieldName)

Returns the values for the specified field. This method is primarily used with dynamic DML to access values for associated objects, such as child relationships.

#### Signature

`public SObject[] getSObjects(String fieldName)`



#### Parameters

-   **_fieldName_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class)


#### Return Value

Type: [SObject](#sobject-class)[]

#### Usage

For more information, see [Dynamic DML](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-dynamic-dml.html).

#### Example


```apex
Account acc = new account(name = 'Acme', description = 'Acme Account');
insert as user acc;
Contact con = new contact(lastname = 'AcmeCon', accountid = acc.id);
insert as user con;

SObject[] a = [SELECT id, (SELECT Name FROM Contacts LIMIT 1) FROM Account WHERE id = :acc.id];
SObject[] contactsDB = a.get(0).getSObjects('Contacts');
String fieldValue = (String)contactsDB.get(0).get('Name');
Assert.areEqual('AcmeCon', fieldValue);
```

### getSObjects(fieldName)

Returns the value for the field specified by the field token `Schema.fieldName`, such as `Schema.Account.Contact`. This method is primarily used with dynamic DML to access values for associated objects, such as child relationships.

#### Signature

`public SObject[] getSObjects(Schema.SObjectType fieldName)`



#### Parameters

-   **_fieldName_**:

    Type: [Schema.SObjectType](https://developer.salesforce.com/docs/platform/apex-ref/ns-schema/sobjecttype/apex-class-schema-sobjecttype.md#sobjecttype-class)


#### Return Value

Type: [SObject](#sobject-class)[]

### getSObjectType()

Returns the token for this SObject. This method is primarily used with describe information.

#### Signature

`public Schema.SObjectType getSObjectType()`



#### Return Value

Type: [Schema.SObjectType](https://developer.salesforce.com/docs/platform/apex-ref/ns-schema/sobjecttype/apex-class-schema-sobjecttype.md#sobjecttype-class)

#### Usage

For more information, see apex_dynamic_describe_objects_understanding.

#### Example


```apex
Account acc = new Account(name = 'Acme', description = 'Acme Account');
Schema.SObjectType expected = Schema.Account.getSObjectType();
Assert.areEqual(expected, acc.getSObjectType());
```

### getQuickActionName()

Retrieves the name of a quick action associated with this SObject. Typically used in triggers.

#### Signature

`public String getQuickActionName()`



#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class)

#### Example


```apex
trigger accTrig2 on Contact (before insert) {
    for (Contact c : Trigger.new) {
        if (c.getQuickActionName() == QuickAction.CreateContact) {
            c.WhereFrom__c = 'GlobalAction';
        } else if (c.getQuickActionName() == Schema.Account.QuickAction.CreateContact) {
            c.WhereFrom__c = 'AccountAction';
        } else if (c.getQuickActionName() == null) {
            c.WhereFrom__c = 'NoAction';
        } else {
            Assert.fail('Unexpected quick action: ' + c.getQuickActionName());
        }
    }
}

```

### hasErrors()

Returns true if an SObject instance has associated errors. The error message can be associated to the SObject instance by using `SObject.addError()`, validation rules, or by other means.

#### Signature

`public Boolean hasErrors()`



#### Return Value

Type: [Boolean](https://developer.salesforce.com/docs/platform/apex-ref/references/boolean/apex-methods-system-boolean.md#boolean-class)

### isClone()

Returns `true` if an entity is cloned from something, even if the entity hasn’t been saved. The method can only be used within the transaction where the entity is cloned, as clone information doesn’t persist in subsequent transactions.

#### Signature

`public Boolean isClone()`



#### Return Value

Type: [Boolean](https://developer.salesforce.com/docs/platform/apex-ref/references/boolean/apex-methods-system-boolean.md#boolean-class)

#### Example


```apex
Account acc = new Account(Name = 'Acme');
insert as user acc;
Account acc2 = acc.clone();
// Test before saving
Assert.isTrue(acc2.isClone());
insert as user acc2;
// Test after saving
Assert.isTrue(acc2.isClone());
```

### isSet(fieldName)

Returns information about the queried sObject field. Returns `true` if the sObject field is populated, either by direct assignment or by inclusion in a SOQL query. Returns `false` if the sObject field isn’t set. If an invalid field is specified, an SObjectException is thrown.

#### Signature

`public Boolean isSet(String fieldName)`

#### Parameters

-   **_fieldName_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class)


#### Return Value

Type: [Boolean](https://developer.salesforce.com/docs/platform/apex-ref/references/boolean/apex-methods-system-boolean.md#boolean-class)

#### Usage

The `isSet` method doesn’t check if a field is accessible to a specific user via org permissions or other specialized access permissions.

#### Example


```apex
Contact  c = new Contact(LastName = 'Joyce');
Assert.isTrue(c.isSet('LastName'));
Assert.isFalse(c.isSet('FirstName')); // FirstName field is not written to
c.firstName = null;
Assert.isTrue(c.isSet('FirstName')); //FirstName field is written to

```

### isSet(field)

Returns information about the queried sObject field. Returns `true` if the sObject field is populated, either by direct assignment or by inclusion in a SOQL query. Returns `false` if the sObject field isn’t set. If an invalid field is specified, an SObjectException is thrown.

#### Signature

`public Boolean isSet(Schema.SObjectField field)`

#### Parameters

-   **_field_**:

    Type:[SObjectField Class](https://developer.salesforce.com/docs/platform/apex-ref/ns-schema/sobjectfield/apex-class-schema-sobjectfield.md#sobjectfield-class)


#### Return Value

Type: [Boolean](https://developer.salesforce.com/docs/platform/apex-ref/references/boolean/apex-methods-system-boolean.md#boolean-class)

#### Usage

The `isSet` method doesn’t check if a field is accessible to a specific user via org permissions or other specialized access permissions.

#### Example


```apex
Contact  newContact = new Contact(LastName = 'Joyce');
insert(newContact); //Insert a new contact with last name Joyce
Contact c = [SELECT FirstName FROM Contact WHERE Id = :newContact.Id WITH USER_MODE];
Assert.isTrue(c.isSet(Contact.FirstName)); //FirstName field in query
Assert.isFalse(c.isSet(Contact.LastName)); //LastName field not in query
```

### put(fieldName, value)

Sets the value for the specified field and returns the previous value for the field.

#### Signature

`public Object put(String fieldName, Object value)`



#### Parameters

-   **_fieldName_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class)

-   **_value_**:

    Type: Object


#### Return Value

Type: Object

#### Example


```apex
Account acc = new Account(name = 'test', description = 'old desc');
String oldDesc = (String)acc.put('description', 'new desc');
Assert.areEqual('old desc', oldDesc);
Assert.areEqual('new desc', acc.description);
```

### put(field, value)

Sets the value for the field specified by the field token `Schema.sObjectField`, such as `Schema.Account.AccountNumber` and returns the previous value for the field.

#### Signature

`public Object put(Schema.SObjectField field, Object value)`



#### Parameters

-   **_field_**:

    Type: [Schema.SObjectField](https://developer.salesforce.com/docs/platform/apex-ref/ns-schema/sobjectfield/apex-class-schema-sobjectfield.md#sobjectfield-class)

-   **_value_**:

    Type: Object


#### Return Value

Type: Object

#### Example


```apex
Account acc = new Account(name = 'test', description = 'old desc');
String oldDesc = (String)acc.put(Schema.Account.Description, 'new desc');
Assert.areEqual('old desc', oldDesc);
Assert.areEqual('new desc', acc.description);
```

**note:** Field tokens aren't available for person accounts. If you access `Schema.Account.fieldname`, where *fieldname* is a placeholder value, you get an exception error. Instead, specify the field name as a string.

### putSObject(fieldName, value)

Sets the value for the specified field. This method is primarily used with dynamic DML for setting external IDs. The method returns the previous value of the field.

#### Signature

`public SObject putSObject(String fieldName, SObject value)`



#### Parameters

-   **_fieldName_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class)

-   **_value_**:

    Type: [SObject](#sobject-class)


#### Return Value

Type: [SObject](#sobject-class)

#### Example


```apex
Account acc = new Account(name = 'Acme', description = 'Acme Account');
insert as user acc;
Contact con = new contact(lastname = 'AcmeCon', accountid = acc.id);
insert as user con;
Account acc2 = new account(name = 'Not Acme');

Contact contactDB = 
    (Contact)[SELECT Id, AccountId, Account.Name FROM Contact WHERE id = :con.id WITH USER_MODE LIMIT 1];
Account a = (Account)contactDB.putSObject('Account', acc2);
Assert.areEqual('Acme', a.name);
Assert.areEqual('Not Acme', contactDB.Account.name);
```

### putSObject(fieldName, value)

Sets the value for the field specified by the token `Schema.SObjectType`. This method is primarily used with dynamic DML for setting external IDs. The method returns the previous value of the field.

#### Signature

`public SObject putSObject(Schema.SObjectType fieldName, SObject value)`



#### Parameters

-   **_fieldName_**:

    Type: [Schema.SObjectType](https://developer.salesforce.com/docs/platform/apex-ref/ns-schema/sobjecttype/apex-class-schema-sobjecttype.md#sobjecttype-class)

-   **_value_**:

    Type: [SObject](#sobject-class)


#### Return Value

Type: [SObject](#sobject-class)

### `recalculateFormulas()`

**Deprecated as of API version 57.0. Use the `recalculateFormulas()` method in the `System.Formula` class instead.**

#### Signature

`public Void recalculateFormulas()`



#### Return Value

Type: Void

#### Usage

This method doesn’t recalculate cross-object formulas. If you call this method on objects that have both cross-object and non-cross-object formula fields, only the non-cross-object formula fields are recalculated.

Each `recalculateFormulas` call counts against the SOQL query limits. See [Execution Governors and Limits](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-gov-limits.html).

**See Also**  


-   [recalculateFormulas(sobjects)](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/formula/apex-class-system-formula.md#recalculateformulassobjects)
-   [What Is a Cross-Object Formula?](https://help.salesforce.com/HTViewHelpDoc?id=customize_cross_object.htm)

### setOptions(DMLOptions)

Sets the DMLOptions object for the SObject.

#### Signature

`public Void setOptions(database.DMLOptions DMLOptions)`



#### Parameters

-   **_DMLOptions_**:

    Type: [Database.DMLOptions](https://developer.salesforce.com/docs/platform/apex-ref/ns-database/dmloptions/apex-methods-system-database-dmloptions.md#dmloptions-class)


#### Return Value

Type: Void

#### Example


```apex
Database.DMLOptions dmo = new Database.dmlOptions();
dmo.assignmentRuleHeader.useDefaultRule = true;

Account acc = new Account(Name = 'Acme');
acc.setOptions(dmo);
```

