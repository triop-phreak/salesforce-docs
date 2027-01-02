---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 30078a950db2cb5928e6546a8ab1e55d601d2b3598698ed9a6746edb0a0f77dc
title: Lists of sObjects
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-dev/references/v68.0/apex/data/collections/apex-list-sobject.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-list-sobject.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8925864ed13179ff426be18cb33e19b752d99e93aa95ea614540fc441ea935af
products:
  - Salesforce Platform
---

# Lists of sObjects

Lists can contain sObjects among other types of elements. Lists of sObjects can be used for bulk processing of data.

You can use a list to store sObjects. Lists are useful when working with SOQL queries. SOQL queries return sObject data and this data can be stored in a list of sObjects. Also, you can use lists to perform bulk operations, such as inserting a list of sObjects with one call.

To declare a list of sObjects, use the `List` keyword followed by the sObject type within \<> characters. For example:



```apex
// Create an empty list of Accounts
List<Account> myList = new List<Account>();

```

## Auto-populating a List from a SOQL Query

You can assign a List variable directly to the results of a SOQL query. The SOQL query returns a new list populated with the records returned. Make sure that the declared List variable contains the same sObject that is being queried. Or you can use the generic sObject data type.

This example shows how to declare and assign a list of accounts to the return value of a SOQL query. The query returns up to 1,000 returns account records containing the Id and Name fields.



```apex
// Create a list of account records from a SOQL query
List<Account> accts = [SELECT Id, Name FROM Account WITH USER_MODE LIMIT 1000];

```

## Adding and Retrieving List Elements

As with lists of primitive data types, you can access and set elements of sObject lists using the `List` methods provided by Apex. For example:



```apex
List<Account> myList = new List<Account>(); // Define a new list
Account a = new Account(Name='Acme'); // Create the account first
myList.add(a);                    // Add the account sObject
Account a2 = myList.get(0);      // Retrieve the element at index 0

```

## Bulk Processing

You can bulk-process a list of sObjects by passing a list to the DML operation. This example shows how you can insert a list of accounts.



```apex
// Define the list
List<Account> acctList = new List<Account>();
// Create account sObjects
Account a1 = new Account(Name='Account1');
Account a2 = new Account(Name='Account2');
// Add accounts to the list
acctList.add(a1);
acctList.add(a2);
// Bulk insert the list
insert as user acctList;
```

**note:** If you perform a bulk insert of Knowledge article versions, make the ownerId of all records the same.

## Record ID Generation

Apex automatically generates IDs for each object in an sObject list that was inserted or upserted using DML. Therefore, a list that contains more than one instance of an sObject cannot be inserted or upserted even if it has a `null` ID. This situation would imply that two IDs would need to be written to the same structure in memory, which is illegal.

For example, the `insert` statement in the following block of code generates a `ListException` because it tries to insert a list with two references to the same sObject (`a`):



```apex
try {

    // Create a list with two references to the same sObject element
    Account a = new Account();
    List<Account> accs = new List<Account>{a, a};

    // Attempt to insert it...
    insert as user accs;

    // Will not get here
    Assert.isTrue(false);
} catch (ListException e) {
    // But will get here
}

```

## Using Array Notation for One-Dimensional Lists of sObjects

Alternatively, you can use the array notation (square brackets) to declare and reference lists of sObjects.

This example declares a list of accounts using the array notation.



```apex
Account[] accts = new Account[1];
```

This example adds an element to the list using square brackets.



```apex
accts[0] = new Account(Name='Acme2');
```

These examples also use the array notation with sObject lists.

## Defines an Account list with no elements.



```apex
List<Account> accts = new Account[]{};
```

## Defines an Account list with memory allocated for three Accounts: a new Account object in the first position, `null` in the second, and another new Account object in the third.



```apex
List<Account> accts = new Account[]
         {new Account(), null, new Account()};
```

## Defines the Contact list with a new list.



```apex
List<Contact> contacts = new List<Contact>
                                  (otherList);
```
