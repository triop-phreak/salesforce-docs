---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: 60ce811a64ff328dfb5b8f2064f8610d16184b03eab1a69f511e497ace2fa30c
title: Apex DML Operations
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_dml_section.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_dml_section.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: c67adb0b0004056bd87a75f8f6b9836949ac70c89806b2696c72cc345a1c7847
description: You can perform DML operations using the Apex DML statements or the methods of the Database class. For lead conversion, use the convertLead method of the Database class. There is no DML counterpart for it.
---
# Apex DML Operations

You can perform DML operations using the Apex DML statements or the methods of the Database class. For lead conversion, use the convertLead method of the Database class. There is no DML counterpart for it.

#### See Also

- [_Apex Developer Guide_: Working with Data in Apex](https://developer.salesforce.com/docs/atlas.en-us.264.0.apexcode.meta/apexcode/apex_data_intro.htm "Apex Developer Guide: Working with Data in Apex - HTML (New Window)")
- [Database Class](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_database.htm#apex_methods_system_database "Contains methods for creating and manipulating data.")

## Apex DML Statements

Use Data Manipulation Language (DML) statements to insert, update, merge, delete, and restore data in Salesforce.

The following Apex DML statements are available:

### Insert Statement

The insert DML operation adds one or more sObjects, such as individual accounts or contacts, to your organization’s data. insert is analogous to the INSERT statement in SQL.

#### Syntax

insert sObject

insert sObject\[\]

In the syntax, sObject is a placeholder value.

#### Example

The following example inserts an account named 'Acme':

Account newAcct = new Account(name = 'Acme');
try {
   insert as user newAcct;
} catch (DmlException e) {
// Process exception here
}

![Note](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/images/icon_note.png)

#### Note

For more information on processing DmlExceptions, see [Bulk DML Exception Handling](https://developer.salesforce.com/docs/atlas.en-us.264.0.apexcode.meta/apexcode/apex_dml_bulk_exceptions.htm).

### Update Statement

The update DML operation modifies one or more existing sObject records, such as individual accounts or contacts, in your organization’s data. update is analogous to the UPDATE statement in SQL.

#### Syntax

update sObject

update sObject\[\]

In the syntax, sObject is a placeholder value.

#### Example

The following example updates the BillingCity field on a single account named 'Acme':

Account a = new Account(Name='Acme2');
insert(a);

Account myAcct = \[SELECT Id, Name, BillingCity FROM Account WHERE Id = :a.Id WITH USER\_MODE\];
myAcct.BillingCity = 'San Francisco'; 

try {
    update as user myAcct;
} catch (DmlException e) {
    // Process exception here
}

![Note](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/images/icon_note.png)

#### Note

For more information on processing DmlExceptions, see [Bulk DML Exception Handling](https://developer.salesforce.com/docs/atlas.en-us.264.0.apexcode.meta/apexcode/apex_dml_bulk_exceptions.htm).

### Upsert Statement

The upsert DML operation creates new records and updates sObject records within a single statement, using a specified field to determine the presence of existing objects, or the ID field if no field is specified.

#### Syntax

upsert sObject​​ \[opt\_field\]

upsert sObject\[\]​​ \[opt\_field\]

In the syntax, sObject and opt\_field are placeholder values.

The upsert statement matches the sObjects with existing records by comparing values of one field. If you don’t specify a field when calling this statement, the upsert statement uses the sObject’s ID to match the sObject with existing records in Salesforce. Alternatively, you can specify a field to use for matching. For custom objects, specify a custom field marked as external ID. For standard objects, you can specify any field that has the idLookup attribute set to true. For example, the Email field of Contact or User has the idLookup attribute set. To check a field’s attribute, see the [Object Reference for Salesforce](https://developer.salesforce.com/docs/atlas.en-us.264.0.object_reference.meta/object_reference/ "HTML (New Window)").

Also, you can use foreign keys to upsert sObject records if they have been set as reference fields. For more information, see [Field Types](https://developer.salesforce.com/docs/atlas.en-us.264.0.object_reference.meta/object_reference/field_types.htm "html (New Window)") in the Object Reference for Salesforce.

The optional field parameter, opt\_field, is a field token (of type Schema.SObjectField). For example, to specify the MyExternalID custom field, the statement is:

upsert as user sObjectList Account.Fields.MyExternalId\_\_c;

If the field used for matching doesn’t have the Unique attribute set, the context user must have the “View All Records” object-level permission for the target object or the “View All Data” permission so that upsert doesn’t accidentally insert a duplicate record.

![Note](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/images/icon_note.png)

#### Note

Custom field matching is case-insensitive only if the custom field has the **Unique** and **Treat "ABC" and "abc" as duplicate values (case insensitive)** attributes selected as part of the field definition. If so, “ABC123” is matched with “abc123.” For more information, see “Create Custom Fields” in the Salesforce online help.

#### How Upsert Chooses to Insert or Update

Upsert uses the sObject record's primary key (the ID), an idLookup field, or an external ID field to determine whether it should create a record or update an existing one:

- If the key isn’t matched, a new object record is created.
- If the key is matched once, the existing object record is updated.
- If the key is matched multiple times, an error is generated and the object record isn’t inserted or updated.

#### Example

This example performs an upsert of a list of accounts.

List<Account> acctList = new List<Account>();
// Fill the accounts list with some accounts

try {
    upsert as user acctList;
} catch (DmlException e) {
   
}

This next example performs an upsert of a list of accounts using a foreign key for matching existing records, if any.

List<Account> acctList = new List<Account>();
// Fill the accounts list with some accounts

try {
    // Upsert using an external ID field
    upsert as user acctList myExtIDField\_\_c;
} catch (DmlException e) {
   
}

### Delete Statement

The delete DML operation deletes one or more existing sObject records, such as individual accounts or contacts, from your organization’s data. delete is analogous to the delete() statement in the SOAP API.

#### Syntax

delete sObject

delete sObject\[\]

In the syntax, sObject is a placeholder value.

#### Example

The following example deletes all accounts that are named 'DotCom':

Account\[\] doomedAccts = \[SELECT Id, Name FROM Account 
                         WHERE Name = 'DotCom' WITH USER\_MODE\]; 
try {
    delete as user doomedAccts;
} catch (DmlException e) {
    // Process exception here
}

![Note](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/images/icon_note.png)

#### Note

For more information on processing DmlExceptions, see [Bulk DML Exception Handling](https://developer.salesforce.com/docs/atlas.en-us.264.0.apexcode.meta/apexcode/apex_dml_bulk_exceptions.htm).

### Undelete Statement

The undelete DML operation restores one or more existing sObject records, such as individual accounts or contacts, from your organization’s Recycle Bin. undelete is analogous to the UNDELETE statement in SQL.

#### Syntax

undelete sObject | ID

undelete sObject\[\] | ID\[\]

In the syntax, sObject and ID are placeholder values.

#### Example

The following example undeletes an account named 'Universal Containers’. The ALL ROWS keyword queries all rows for both top level and aggregate relationships, including deleted records and archived activities.

Account\[\] savedAccts = \[SELECT Id, Name FROM Account WHERE Name = 'Universal Containers' WITH USER\_MODE ALL ROWS\]; 
try {
    undelete as user savedAccts;
} catch (DmlException e) {
    // Process exception here
}

![Note](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/images/icon_note.png)

#### Note

For more information on processing DmlExceptions, see [Bulk DML Exception Handling](https://developer.salesforce.com/docs/atlas.en-us.264.0.apexcode.meta/apexcode/apex_dml_bulk_exceptions.htm).

### Merge Statement

The merge statement merges up to three records of the same sObject type into one of the records, deleting the others, and re-parenting any related records.

![Note](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/images/icon_note.png)

#### Note

This DML operation does not have a matching Database system method.

#### Syntax

merge sObject sObject

merge sObject sObject\[\]

merge sObject ID

merge sObject ID\[\]

In the syntax, sObject and ID are placeholder values.

The first parameter represents the master record into which the other records are to be merged. The second parameter represents the one or two other records that should be merged and then deleted. You can pass these other records into the merge statement as a single sObject record or ID, or as a list of two sObject records or IDs.

#### Example

The following example merges two accounts named 'Acme Inc.' and 'Acme' into a single record:

List<Account> ls = new List<Account>{new Account(name='Acme Inc.'),new Account(name='Acme')};
insert as user ls;
Account masterAcct = \[SELECT Id, Name FROM Account WHERE Name = 'Acme Inc.' WITH USER\_MODE LIMIT 1\];
Account mergeAcct = \[SELECT Id, Name FROM Account WHERE Name = 'Acme' WITH USER\_MODE LIMIT 1\];
try {
    merge as user masterAcct mergeAcct;
} catch (DmlException e) {
    // Process exception here
}

![Note](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/images/icon_note.png)

#### Note

For more information on processing DmlExceptions, see [Bulk DML Exception Handling](https://developer.salesforce.com/docs/atlas.en-us.264.0.apexcode.meta/apexcode/apex_dml_bulk_exceptions.htm).