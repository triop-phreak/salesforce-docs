---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1854ea8471f79fd204d0f2a7e62023bc4298f97e2130ed8c6d0ed44bb2dde67a
title: Using Apex Variables in SOQL and SOSL Queries
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-dev/references/v69.0/apex/data/soql/langcon-apex-soql-variables.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/langcon-apex-soql-variables.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 46d5c88862f8662c9a3d508c0f806c49b32cae881e4755e855406741616538ec
products:
  - Salesforce Platform
---

# Using Apex Variables in SOQL and SOSL Queries

SOQL and SOSL statements in Apex can reference Apex code variables and expressions if they’re preceded by a colon (`:`). This use of a local code variable within a SOQL or SOSL statement is called a _bind_. The Apex parser first evaluates the local variable in code context before executing the SOQL or SOSL statement. Bind expressions can be used as:

- The search string in `FIND` clauses.
- The filter literals in `WHERE` clauses.
- The value of the `IN` or `NOT IN` operator in `WHERE` clauses, allowing filtering on a dynamic set of values. Note that this is of particular use with a list of IDs or Strings, though it works with lists of any type.
- The division names in `WITH DIVISION` clauses.
- The numeric value in `LIMIT` clauses.
- The numeric value in `OFFSET` clauses.

For example:



```apex
Account A = new Account(Name='xxx');
insert as user A;
Account B;

// A simple bind
B = [SELECT Id FROM Account WHERE Id = :A.Id WITH USER_MODE];

// A bind with arithmetic
B = [SELECT Id FROM Account
     WHERE Name = :('x' + 'xx') WITH USER_MODE];

String s = 'XXX';

// A bind with expressions
B = [SELECT Id FROM Account
     WHERE Name = :'XXXX'.substring(0,3) WITH USER_MODE];

// A bind with INCLUDES clause
B = [SELECT Id FROM Account WHERE :A.TYPE INCLUDES (‘Customer – Direct; Customer – Channel’) WITH USER_MODE];

// A bind with an expression that is itself a query result
B = [SELECT Id FROM Account
     WHERE Name = :[SELECT Name FROM Account
                    WHERE Id = :A.Id WITH USER_MODE].Name
                    WITH USER_MODE];

Contact C = new Contact(LastName='xxx', AccountId=A.Id);
insert as user new Contact[]{C, new Contact(LastName='yyy',
                                    accountId=A.id)};

// Binds in both the parent and aggregate queries
B = [SELECT Id, (SELECT Id FROM Contacts
                 WHERE Id = :C.Id)
     FROM Account
     WHERE Id = :A.Id WITH USER_MODE];

// One contact returned
Contact D = B.Contacts;

// A limit bind
Integer i = 1;
B = [SELECT Id FROM Account WITH USER_MODE LIMIT :i];

// An OFFSET bind
Integer offsetVal = 10;
List<Account> offsetList = [SELECT Id FROM Account WITH USER_MODE OFFSET :offsetVal];

// An IN-bind with an Id list. Note that a list of sObjects
// can also be used--the Ids of the objects are used for
// the bind
Contact[] cc = [SELECT Id FROM Contact WITH USER_MODE LIMIT 2];
Task[] tt = [SELECT Id FROM Task WHERE WhoId IN :cc WITH USER_MODE];

// An IN-bind with a String list
String[] ss = new String[]{'a', 'b'};
Account[] aa = [SELECT Id FROM Account
                WHERE AccountNumber IN :ss WITH USER_MODE];

// A SOSL query with binds in all possible clauses

String myString1 = 'aaa';
String myString2 = 'bbb';
Integer myInt3 = 11;
String myString4 = 'ccc';
Integer myInt5 = 22;

List<List<SObject>> searchList = [FIND :myString1 IN ALL FIELDS
                                  RETURNING
                                     Account (Id, Name WHERE Name LIKE :myString2
                                              LIMIT :myInt3),
                                     Contact,
                                     Opportunity,
                                     Lead
                                  WITH DIVISION =:myString4
                                  LIMIT :myInt5];

```

**note:** Apex bind variables aren’t supported for the units parameter in the `DISTANCE` function. This query doesn’t work.



```apex
String units = 'mi';
List<Account> accountList =
    [SELECT ID, Name, BillingLatitude, BillingLongitude
     FROM Account
     WHERE DISTANCE(My_Location_Field__c, GEOLOCATION(10,10), :units) < 10];
```
