---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3e89f66826872a9177426db5d2b163fd97533012479033c5cbab677ca4cf232c
title: SOQL For Loops
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-dev/references/v69.0/apex/langcon/loops/langcon-apex-loops-for-soql.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/langcon-apex-loops-for-soql.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d21706af73c9a738d25ea6ce036198647dc5ead79cf86ce1e6ec91ddab1026f9
products:
  - Salesforce Platform
---

# SOQL For Loops

SOQL `for` loops iterate over all of the sObject records returned by a SOQL query.

In the syntax of a SOQL `for` loop, _variable_, _variable_list_, _soql_query_, and _code_block_ are placeholder values. The syntax is either:



```apex
for (variable : [soql_query]) {
    code_block
}
```

or



```apex
for (variable_list : [soql_query]) {
    code_block
}
```

Both _variable_ and _variable_list_ must be of the same type as the sObjects that are returned by the _soql_query_. As in standard SOQL queries, the `[`_soql_query_`]` statement can refer to code expressions in their `WHERE` clauses using the `:` syntax. For example:



```apex
String s = 'Acme';
for (Account a : [SELECT Id, Name from Account
                  where Name LIKE :(s+'%') WITH USER_MODE]) {
    // Your code
}
```

The following example combines creating a list from a SOQL query, with the DML `update` method.



```apex
// Create a list of account records from a SOQL query
List<Account> accs = [SELECT Id, Name FROM Account WHERE Name = 'Siebel' WITH USER_MODE];

// Loop through the list and update the Name field
for(Account a : accs){
   a.Name = 'Oracle';
}

// Update the database
update as user accs;

```

## SOQL For Loops Versus Standard SOQL Queries

SOQL `for` loops differ from standard SOQL statements because of the method they use to retrieve sObjects. While the standard queries discussed in [SOQL and SOSL Queries](https://developer.salesforce.com/docs/platform/apex-dev/data/soql/langcon-apex-soql.md) can retrieve either the `count` of a query or a number of object records, SOQL `for` loops retrieve all sObjects, using efficient chunking with calls to the `query` and `queryMore` methods of SOAP API. Developers can avoid the limit on heap size by using a SOQL `for` loop to process query results that return multiple records. However, this approach can result in more CPU cycles being used. See [Total heap size](https://developer.salesforce.com/docs/platform/apex-dev/limits/apex-gov-limits.md).

Queries including an [aggregate function](https://developer.salesforce.com/docs/platform/apex-dev/data/soql/langcon-apex-soql-agg-fns.md) don't support `queryMore`. A run-time exception occurs if you use a query containing an aggregate function that returns more than 2,000 rows in a `for` loop.

For fine-grained control over the results of a SOQL query, consider using Apex cursors. See [Apex Cursors](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_cursors.htm).

## SOQL For Loop Formats

SOQL `for` loops can process records one at a time using a single sObject variable, or in batches of 200 sObjects at a time using an sObject list:

- The single sObject format executes the `for` loop's `<code_block>` one time per sObject record. Consequently, it’s easy to understand and use, but is grossly inefficient if you want to use data manipulation language (DML) statements within the `for` loop body. Each DML statement ends up processing only one sObject at a time.
- The sObject list format executes the `for` loop's `<code_block>` one time per list of 200 sObjects. Consequently, it’s a little more difficult to understand and use, but is the optimal choice if you must use DML statements within the `for` loop body. Each DML statement can bulk process a list of sObjects at a time.

For example, the following code illustrates the difference between the two types of SOQL query `for` loops:



```apex
// Create a savepoint because the data should not be committed to the database
Savepoint sp = Database.setSavepoint();

insert as user new Account[]{new Account(Name = 'yyy'),
                     new Account(Name = 'yyy'),
                     new Account(Name = 'yyy')};

// The single sObject format executes the for loop once per returned record
Integer i = 0;
for (Account tmp : [SELECT Id FROM Account WHERE Name = 'yyy' WITH USER_MODE]) {
    i++;
}
Assert.areEqual(3, i); // Since there were three accounts named 'yyy' in the
                       // database, the loop executed three times

// The sObject list format executes the for loop once per returned batch
// of records
i = 0;
Integer j;
for (Account[] tmp : [SELECT Id FROM Account WHERE Name = 'yyy' WITH USER_MODE]) {
    j = tmp.size();
    i++;
}
Assert.areEqual(3, j); // The lt should have contained the three accounts
                       // named 'yyy'
Assert.areEqual(1, i); // Since a single batch can hold up to 200 records and,
                       // only three records should have been returned, the
                       // loop should have executed only once

// Revert the database to the original state
Database.rollback(sp);
```

**note:** - The `break` and `continue` keywords can be used in both types of inline query `for` loop formats. When using the sObject list format, `continue` skips to the next list of sObjects.
- DML statements can only process up to 10,000 records at a time, and sObject list `for` loops process records in batches of 200. Consequently, if you’re inserting, updating, or deleting more than one record per returned record in an sObject list `for` loop, it’s possible to encounter runtime limit’s errors.
- You can get a `QueryException` in a SOQL `for` loop with the message `Aggregate query has too many rows for direct assignment, use FOR loop`. This exception is sometimes thrown when accessing a large set of child records (200 or more) of a retrieved sObject inside the loop, or when getting the size of such a record set. For example, the query in the following SOQL `for` loop retrieves child contacts for a particular account. If this account contains more than 200 child contacts, the statements in the `for` loop cause an exception.

  

  ```apex
  for (Account acct : [SELECT Id, Name, (SELECT Id, Name FROM Contacts)
                      FROM Account WHERE Id IN ('<ID value>') WITH USER_MODE]) {
      List<Contact> contactList = acct.Contacts; // Causes an error
      Integer count = acct.Contacts.size(); // Causes an error
      // Note: If JSON.serialize() is used here on acct, the resulting JSON won't have the complete set of Contacts
  }
  ```

  To avoid getting this exception, use a `for` loop to iterate over the child records, as follows.

  

  ```apex
  for (Account acct : [SELECT Id, Name, (SELECT Id, Name FROM Contacts)
                      FROM Account WHERE Id IN ('<ID value>') WITH USER_MODE]) {
      Integer count=0;
      for (Contact c : acct.Contacts) {
          count++;
      }
  }
  ```

  In this example, if `JSON.serialize()` is used on _acct_, only the records that have been retrieved so far will be returned and serialized. Because the Apex SOQL for-loop mechanism is designed to minimize the amount of heap usage by keeping only a subset of the record data in memory, the complete sObject and any subquery sObjects will not be available to obtain complete serialization.
