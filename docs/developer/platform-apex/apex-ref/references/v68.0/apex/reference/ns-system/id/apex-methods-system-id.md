---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0b068df2353857a0ea4b9cb3a737a43a664434b7d1df30af151b4159a2112526
title: Id Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-system/id/apex-methods-system-id.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-methods-system-id.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d11987a0a388f0ceab44e25ebc7259e493f4e5483b377f77d0d5d91011d247fb
products:
  - Salesforce Platform
---

# Id Class

Contains methods for the ID primitive data type.

## Namespace

[System](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-system.md)

## Example: Getting an sObject Token From an ID

This sample shows how to use the `getSObjectType` method to obtain an sObject token from an ID. The `updateOwner` method in this sample accepts a list of IDs of the sObjects to update the ownerId field of. This list contains IDs of sObjects of the same type. The second parameter is the new owner ID. Note that since it is a future method, it doesn’t accept sObject types as parameters; this is why it accepts IDs of sObjects. This method gets the sObject token from the first ID in the list, then does a describe to obtain the object name and constructs a query dynamicallly. It then queries for all sObjects and updates their owner ID fields to the new owner ID.


```apex
public with sharing class MyDynamicSolution {
    @Future
    public static void updateOwner(List<ID> objIds, ID newOwnerId) {
        // Validate input
        Assert.isNotNull(objIds);
        Assert.isTrue(objIds.size() > 0);
        Assert.isNotNull(newOwnerId);
        
        // Get the sObject token from the first ID
        // (the List contains IDs of sObjects of the same type).
        Schema.SObjectType token = objIds[0].getSObjectType();
        
        // Using the token, do a describe 
        // and construct a query dynamically. 
        Schema.DescribeSObjectResult dr = token.getDescribe();
        String queryString = 'SELECT ownerId FROM ' + dr.getName() + 
            ' WHERE ';
        for(ID objId : objIds) {
            queryString += 'Id=\'' + objId + '\' OR ';
        }    
        // Remove the last ' OR'
        queryString = queryString.subString(0, queryString.length() - 4);

        sObject[] objDBList = Database.query(queryString, AccessLevel.USER_MODE);
        Assert.isTrue(objDBList.size() > 0);
        
        // Update the owner ID on the sObjects
        for(Integer i=0;i<objDBList.size();i++) {
            objDBList[i].put('ownerId', newOwnerId);
        }        
        Database.SaveResult[] srList = Database.update(objDBList, false, AccessLevel.USER_MODE);
        for(Database.SaveResult sr : srList) {
            if (sr.isSuccess()) {
                System.debug('Updated owner ID successfully for ' + 
                    dr.getName() + ' ID ' + sr.getId());
            }
            else {
                System.debug('Updating ' + dr.getName() + ' returned the following errors.');
                for(Database.Error e : sr.getErrors()) {
                    System.debug(e.getMessage());
                }
            }
        }
    }
}
```

## Id Methods

The following are methods for `Id`.

-   **[addError(errorMsg)](#adderrorerrormsg)**  


    Marks a trigger record with a custom error message and prevents any DML operation from occurring.

-   **[addError(errorMsg, escape)](#adderrorerrormsg-escape)**  


    Marks a trigger record with a custom error message, specifies if the error message should be escaped, and prevents any DML operation from occurring.

-   **[addError(exceptionError)](#adderrorexceptionerror)**  


    Marks a trigger record with a custom error message and prevents any DML operation from occurring.

-   **[addError(exceptionError, escape)](#adderrorexceptionerror-escape)**  


    Marks a trigger record with a custom error message and prevents any DML operation from occurring.

-   **[getSObjectType()](#getsobjecttype)**  


    Returns the token for the sObject corresponding to this ID. This method is primarily used with describe information.

-   **[to15()](#to15)**  


    Converts an 18-character Id value to a 15-character case-sensitive string.

-   **[valueOf(toID)](#valueoftoid)**  


    Converts the specified String into an ID and returns the ID.

-   **[valueOf(str, restoreCasing)](#valueofstr-restorecasing)**  


    Converts the specified string into an ID and returns the ID. If `restoreCasing` is `true`, and the string represents an 18-character ID that has incorrect casing, the method returns an 18-character ID that is correctly aligned with its encoded casing.


### addError(errorMsg)

Marks a trigger record with a custom error message and prevents any DML operation from occurring.

#### Signature

`public Void addError(String errorMsg)`



#### Parameters

-   **_errorMsg_**: Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class) The error message to mark the record with.

#### Return Value

Type: Void

#### Usage

This method is similar to the [`addError(errorMsg)`](https://developer.salesforce.com/docs/platform/apex-ref/references/sobject/apex-methods-system-sobject.md#adderrorerrormsg) sObject method.

**note:** This method escapes any HTML markup in the specified error message. The escaped characters are: `\n`, `<`, `>`, `&`, `"`, `\`, `\u2028`, `\u2029`, and `\u00a9`. As a result, HTML markup is not rendered; instead, it is displayed as text in the Salesforce user interface.

#### Example


```apex
Trigger.new[0].Id.addError('bad');
```

### addError(errorMsg, escape)

Marks a trigger record with a custom error message, specifies if the error message should be escaped, and prevents any DML operation from occurring.

#### Signature

`public Void addError(String errorMsg, Boolean escape)`



#### Parameters

-   **_errorMsg_**: Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class)

    The error message to mark the record with.

-   **_escape_**: Type: [Boolean](https://developer.salesforce.com/docs/platform/apex-ref/references/boolean/apex-methods-system-boolean.md#boolean-class)

    Indicates whether any HTML markup in the custom error message should be escaped (`true`) or not (`false`). This parameter is ignored in both Lightning Experience and the Salesforce mobile app, and the HTML is always escaped. The escape parameter only applies in Salesforce Classic.


#### Return Value

Type: Void

#### Usage

The escaped characters are: `\n`, `<`, `>`, `&`, `"`, `\`, `\u2028`, `\u2029`, and `\u00a9`. As a result, HTML markup is not rendered; instead, it is displayed as text in the Salesforce user interface.

**warning:** Be cautious if you specify `false` for the _escape_ argument. Unescaped strings displayed in the Salesforce user interface can represent a vulnerability in the system because these strings might contain harmful code. If you want to include HTML markup in the error message, call this method with a `false` *escape* argument. Make sure that you escape any dynamic content, such as input field values. Otherwise, specify `true` for the *escape* argument or call [`addError(String errorMsg)`](#adderrorerrormsg) instead.

#### Example


```apex
Trigger.new[0].Id.addError('Fix & resubmit', false);
```

### addError(exceptionError)

Marks a trigger record with a custom error message and prevents any DML operation from occurring.

#### Signature

`public Void addError(Exception exceptionError)`



#### Parameters

-   **_exceptionError_**: Type: [System.Exception](https://developer.salesforce.com/docs/platform/apex-ref/references/exception/apex-classes-exception-methods.md) An Exception object or a custom exception object that contains the error message to mark the record with.

#### Return Value

Type: Void

#### Usage

This method is similar to the [`addError(exceptionError)`](https://developer.salesforce.com/docs/platform/apex-ref/references/sobject/apex-methods-system-sobject.md#adderrorexceptionerror) sObject method.

This method escapes any HTML markup in the specified error message. The escaped characters are: `\n`, `<`, `>`, `&`, `"`, `\`, `\u2028`, `\u2029`, and `\u00a9`. As a result, HTML markup is not rendered; instead, it is displayed as text in the Salesforce user interface.

#### Example


```apex
public with sharing class MyException extends Exception{}

```

This trigger marks the first record in `Trigger.new` with the exception.


```apex
trigger AddErrorExample on Account (before insert) {
    Trigger.new[0].Id.addError(new MyException('Invalid Id'));
}
```

### addError(exceptionError, escape)

Marks a trigger record with a custom error message and prevents any DML operation from occurring.

#### Signature

`public Void addError(Exception exceptionError, Boolean escape)`



#### Parameters

-   **_exceptionError_**: Type: [System.Exception](https://developer.salesforce.com/docs/platform/apex-ref/references/exception/apex-classes-exception-methods.md)

    An Exception object or a custom exception object that contains the error message to mark the record with.

-   **_escape_**: Type: [Boolean](https://developer.salesforce.com/docs/platform/apex-ref/references/boolean/apex-methods-system-boolean.md#boolean-class)

    Indicates whether any HTML markup in the custom error message should be escaped (`true`) or not (`false`). This parameter is ignored in both Lightning Experience and the Salesforce mobile app, and the HTML is always escaped. The escape parameter only applies in Salesforce Classic.


#### Return Value

Type: Void

#### Usage

The escaped characters are: `\n`, `<`, `>`, `&`, `"`, `\`, `\u2028`, `\u2029`, and `\u00a9`. As a result, HTML markup is not rendered; instead, it is displayed as text in the Salesforce user interface.

**warning:** Be cautious if you specify `false` for the _escape_ argument. Unescaped strings displayed in the Salesforce user interface can represent a vulnerability in the system because these strings might contain harmful code. If you want to include HTML markup in the error message, call this method with a `false` *escape* argument. Make sure that you escape any dynamic content, such as input field values. Otherwise, specify `true` for the *escape* argument or call [`addError(Exception e)`](#adderrorexceptionerror) instead.

#### Example


```apex
public with sharing class MyException extends Exception{}

```

This trigger marks the first record in `Trigger.new` with an unescaped exception.


```apex
trigger AddErrorIdEscapeExample on Account (before insert) {
    Trigger.new[0].Id.addError(new MyException('Invalid Id & other issues'), false);
}
```

### getSObjectType()

Returns the token for the sObject corresponding to this ID. This method is primarily used with describe information.

#### Signature

`public Schema.SObjectType getSObjectType()`



#### Return Value

Type: [Schema.SObjectType](https://developer.salesforce.com/docs/platform/apex-ref/ns-schema/sobjecttype/apex-class-schema-sobjecttype.md#sobjecttype-class)

#### Usage

For more information about describes, see [Understanding Apex Describe Information](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-dynamic-describe-objects-understanding.html).

#### Example


```apex
account a = new account(name = 'account');
insert as user a;
Id myId = a.id;
Assert.areEqual(Schema.Account.SObjectType, myId.getSobjectType());
```

### to15()

Converts an 18-character Id value to a 15-character case-sensitive string.

#### Signature

`public static string to15()`



#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class)

#### Example


```apex
String Id_15_char = '0D5B000001DVM9t';
String Id_18_char = '0D5B000001DVM9tkAh';
ID testId = Id_18_char;
Assert.areEqual(testId.to15(),Id_15_char);
```

### valueOf(toID)

Converts the specified String into an ID and returns the ID.

#### Signature

`public static ID valueOf(String toID)`



#### Parameters

-   **_toID_**: Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class)

#### Return Value

Type: [ID](#id-class)

#### Example


```apex
Id myId = Id.valueOf('001xa000003DIlo');

```

#### Versioned Behavior Changes

In API version 54.0 and later, assignment of an invalid 15 or 18 character ID to a variable results in a `System.StringException` exception.

### `valueOf(str, restoreCasing)`

Converts the specified string into an ID and returns the ID. If `restoreCasing` is `true`, and the string represents an 18-character ID that has incorrect casing, the method returns an 18-character ID that is correctly aligned with its encoded casing.

#### Signature

`public static Id valueOf(String str, Boolean restoreCasing)`



#### Parameters

-   **_str_**: Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class) String to be converted to an ID
-   **_restoreCasing_**: Type: [Boolean](https://developer.salesforce.com/docs/platform/apex-ref/references/boolean/apex-methods-system-boolean.md#boolean-class) If set to `true`, and _str_ represents an 18-character ID, the method returns an 18-character ID that is correctly aligned with its casing.

#### Return Value

Type: [Id](#id-class)

The return value depends on both the _str_ and the _restoreCasing_ parameter values.

**note:** If the _str_ is invalid, the method throws a `System.StringException` exception.

|Parameters|restoreCasing=true|restoreCasing=false|
|----------|------------------|-------------------|
|Valid 15-character _str_ value|Because the 15-character input value can’t be encoded for casing, the method throws a `System.StringException`.|The method returns a 15-character ID.|
|Valid 18-character _str_ value|The method returns an 18-character ID that is correctly aligned with its encoded casing.|The method doesn’t attempt to correctly align the casing of the 18-character ID and returns an 18-character ID.|

