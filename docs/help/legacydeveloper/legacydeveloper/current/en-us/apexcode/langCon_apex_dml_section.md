---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: ab6f8f98cbd3c29952a58fe17852149ee5f6c92ce1758bd1e3376154a716078d
title: Adding and Retrieving Data With DML
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexcode/langCon_apex_dml_section.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/langCon_apex_dml_section.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: f9f94d74953de63ceafb8df3e6572caf74aa6ece7e67bc9db86c4647dd549ac7
description: Apex is tightly integrated with the Lightning Platform persistence layer. Records in the database can be inserted and manipulated through Apex directly using simple statements. The language in Apex that allows you to add and manage records in the database is the Data Manipulation Language (DML). In contrast to the SOQL language, which is used for read operations (querying records), DML is used for write operations.
---
# Adding and Retrieving Data With DML

Apex is tightly integrated with the Lightning Platform persistence layer. Records in the database can be inserted and manipulated through Apex directly using simple statements. The language in Apex that allows you to add and manage records in the database is the Data Manipulation Language (DML). In contrast to the SOQL language, which is used for read operations (querying records), DML is used for write operations.

Before inserting or manipulating records, record data is created in memory as sObjects. The sObject data type is a generic data type and corresponds to the data type of the variable that will hold the record data. There are specific data types, subtyped from the sObject data type, which correspond to data types of standard object records, such as Account or Contact, and custom objects, such as Invoice\_Statement\_\_c. Typically, you will work with these specific sObject data types. But sometimes, when you don’t know the type of the sObject in advance, you can work with the generic sObject data type. This is an example of how you can create a new specific Account sObject and assign it to a variable.

Account a = new Account(Name='Account Example');

In the previous example, the account referenced by the variable a exists in memory with the required Name field. However, it is not persisted yet to the Lightning Platform persistence layer. You need to call DML statements to persist sObjects to the database. Here is an example of creating and persisting this account using the insert statement.

Account a = new Account(Name='Account Example');
insert as user a;

Also, you can use DML to modify records that have already been inserted. Among the operations you can perform are record updates, deletions, restoring records from the Recycle Bin, merging records, or converting leads. After querying for records, you get sObject instances that you can modify and then persist the changes of. This is an example of querying for an existing record that has been previously persisted, updating a couple of fields on the sObject representation of this record in memory, and then persisting this change to the database.

// Query existing account.
Account a = \[SELECT Name,Industry 
               FROM Account 
               WHERE Name='Account Example' 
               WITH USER\_MODE LIMIT 1\];

// Write the old values the debug log before updating them.
System.debug('Account Name before update: ' + a.Name); // Name is Account Example
System.debug('Account Industry before update: ' + a.Industry);// Industry is not set

// Modify the two fields on the sObject.
a.Name = 'Account of the Day';
a.Industry = 'Technology';

// Persist the changes.
update as user a;

// Get a new copy of the account from the database with the two fields.
Account a = \[SELECT Name,Industry 
             FROM Account 
             WHERE Name='Account of the Day' 
             WITH USER\_MODE LIMIT 1\];

// Verify that updated field values were persisted.
Assert.areEqual('Account of the Day', a.Name);
Assert.areEqual('Technology', a.Industry);