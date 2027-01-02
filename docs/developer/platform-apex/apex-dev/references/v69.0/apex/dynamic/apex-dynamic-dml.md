---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8d493e07bc9063101a50188c0ebef9893f6666b12cb73c8dd547cd99ca7c924c
title: Dynamic DML
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-dev/references/v69.0/apex/dynamic/apex-dynamic-dml.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-dynamic-dml.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ff1afc18f310cc10646fb3c2919983ba39f860514715a7ba4e33f5fa960ee068
products:
  - Salesforce Platform
---

# Dynamic DML

In addition to querying describe information and building SOQL queries at runtime, you can also create sObjects dynamically, and insert them into the database using DML.

To create a new sObject of a given type, use the `newSObject` method on an sObject token. Note that the token must be cast into a concrete sObject type (such as Account). For example:



```apex
// Get a new account
Account a = new Account();
// Get the token for the account
Schema.sObjectType tokenA = a.getSObjectType();
// The following produces an error because the token is a generic sObject, not an Account
// Account b = tokenA.newSObject();
// The following works because the token is cast back into an Account
Account b = (Account)tokenA.newSObject();

```

Though the sObject token `tokenA` is a token of Account, it is considered an sObject because it is accessed separately. It must be cast back into the concrete sObject type Account to use the `newSObject` method. For more information on casting, see [Classes and Casting](https://developer.salesforce.com/docs/platform/apex-dev/references/classes/apex-classes-casting.md).

You can also specify an ID with `newSObject` to create an sObject that references an existing record that you can update later. For example:



```apex
SObject s = Database.query('SELECT Id FROM account LIMIT 1', AccessLevel.USER_MODE)[0].getSObjectType().
                                       newSObject([SELECT Id FROM Account WITH USER_MODE LIMIT 1][0].Id);
```

See [SObjectType Class](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_class_Schema_SObjectType.htm).

## Dynamic sObject Creation Example

This example shows how to obtain the sObject token through the `Schema.getGlobalDescribe` method and then creates a new sObject using the `newSObject` method on the token. This example also contains a test method that verifies the dynamic creation of an account.



```apex
public with sharing class DynamicSObjectCreation {
    public static sObject createObject(String typeName) {
        Schema.SObjectType targetType = Schema.getGlobalDescribe().get(typeName);
        if (targetType == null) {
            // throw an exception
        }

        // Instantiate an sObject with the type passed in as an argument
        //  at run time.
        return targetType.newSObject();
    }
}
```



```apex
@IsTest
private with sharing class DynamicSObjectCreationTest {
    @IsTest
    static void testObjectCreation() {
        String typeName = 'Account';
        String acctName = 'Acme';

        // Create a new sObject by passing the sObject type as an argument.
        Account a = (Account)DynamicSObjectCreation.createObject(typeName);
        Assert.areEqual(typeName, String.valueOf(a.getSobjectType()));
        // Set the account name and insert the account.
        a.Name = acctName;
        insert as user a;

        // Verify the new sObject got inserted.
        Account[] b = [SELECT Name from Account WHERE Name = :acctName WITH USER_MODE];
        Assert.isTrue(b.size() > 0);
    }
}
```

## Setting and Retrieving Field Values

Use the `get` and `put` methods on an object to set or retrieve values for fields using either the API name of the field expressed as a String, or the field's token. In the following example, the API name of the field `AccountNumber` is used:



```apex
SObject s = [SELECT AccountNumber FROM Account WITH USER_MODE LIMIT 1];
Object o = s.get('AccountNumber');
s.put('AccountNumber', 'abc');

```

The following example uses the `AccountNumber` field's token instead:



```apex
Schema.DescribeFieldResult dfr = Schema.sObjectType.Account.fields.AccountNumber;
Sobject s = Database.query('SELECT AccountNumber FROM Account LIMIT 1', AccessLevel.USER_MODE);
s.put(dfr.getsObjectField(), '12345');

```

The Object scalar data type can be used as a generic data type to set or retrieve field values on an sObject. This is equivalent to the [anyType](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/field_types.htm) field type. Note that the Object data type is different from the sObject data type, which can be used as a generic type for any sObject.

**note:** Apex classes and triggers saved (compiled) using API version 15.0 and higher produce a runtime error if you assign a String value that is too long for the field.

## Setting and Retrieving Foreign Keys

Apex supports populating foreign keys by name (or external ID) in the same way as the API. To set or retrieve the scalar ID value of a foreign key, use the `get` or `put` methods.

To set or retrieve the _record_ associated with a foreign key, use the `getSObject` and `putSObject` methods. Note that these methods must be used with the sObject data type, not Object. For example:



```apex
SObject c =
   Database.query('SELECT Id, FirstName, AccountId, Account.Name FROM Contact LIMIT 1', AccessLevel.USER_MODE);
SObject a = c.getSObject('Account');

```

There is no need to specify the external ID for a parent sObject value while working with child sObjects. If you provide an ID in the parent sObject, it is ignored by the DML operation. Apex assumes the foreign key is populated through a relationship SOQL query, which always returns a parent object with a populated ID. If you have an ID, use it with the child object.

For example, suppose that custom object C1 has a foreign key `C2__c` that links to a parent custom object C2. You want to create a C1 object and have it associated with a C2 record named 'AW Computing' (assigned to the value `C2__r`). You do not need the ID of the 'AW Computing' record, as it is populated through the relationship of parent to child. For example:



```apex
insert as user new C1__c(Name = 'x', C2__r = new C2__c(Name = 'AW Computing'));

```

If you had assigned a value to the ID for `C2__r`, it would be ignored. If you do have the ID, assign it to the object (`C2__c`), not the record.

You can also access foreign keys using dynamic Apex. The following example shows how to get the values from a subquery in a parent-to-child relationship using dynamic Apex:



```apex
String queryString = 'SELECT Id, Name, ' +
           '(SELECT FirstName, LastName FROM Contacts LIMIT 1) FROM Account';
SObject[] queryParentObject = Database.query(queryString, AccessLevel.USER_MODE);

for (SObject parentRecord : queryParentObject){
    Object ParentFieldValue = parentRecord.get('Name');
    // Prevent a null relationship from being accessed
    SObject[] childRecordsFromParent = parentRecord.getSObjects('Contacts');
    if (childRecordsFromParent != null) {
        for (SObject childRecord : childRecordsFromParent){
            Object ChildFieldValue1 = childRecord.get('FirstName');
            Object ChildFieldValue2 = childRecord.get('LastName');
            System.debug('Account Name: ' + ParentFieldValue +
            '. Contact Name: '+ ChildFieldValue1 + ' ' + ChildFieldValue2);
        }
    }
}
```
