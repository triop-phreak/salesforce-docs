---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 58c21d72c00ea206cc3d8947a04e822451fe6041df13f9c62565aa60433de23a
title: Expressions
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-dev/references/v69.0/apex/langcon/langcon-apex-expressions-understanding.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/langcon-apex-expressions-understanding.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7752c4901d42066d6a0da1d98cbcf0d56115c42e566217093dc8291a582049ed
products:
  - Salesforce Platform
---

# Expressions

An expression is a construct made up of variables, operators, and method invocations that evaluates to a single value.

In Apex, an expression is always one of the following types:

- A literal expression. For example:

  

  ```apex
  1 + 1
  ```

- A new sObject, Apex object, list, set, or map. For example:

  

  ```apex
  new Account(<field_initializers>)
  new Integer[<n>]
  new Account[]{<elements>}
  new List<Account>()
  new Set<String>{}
  new Map<String, Integer>()
  new myRenamingClass(string oldName, string newName)
  ```

- Any value that can act as the left-hand of an assignment operator (L-values), including variables, one-dimensional list positions, and most sObject or Apex object field references. For example:

  

  ```apex
  Integer i
  myList[3]
  myContact.name
  myRenamingClass.oldName
  ```

- Any sObject field reference that is not an L-value, including:

  - The ID of an sObject in a list (see [Lists](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/datatypes/langcon-apex-collections-lists.md))
  - A set of child records associated with an sObject (for example, the set of contacts associated with a particular account). This type of expression yields a query result, much like SOQL and SOSL queries.

- A SOQL or SOSL query surrounded by square brackets, allowing for on-the-fly evaluation in Apex. For example:

  

  ```apex
  Account[] aa = [SELECT Id, Name FROM Account WHERE Name ='Acme' WITH USER_MODE];
  Integer i = [SELECT COUNT() FROM Contact WHERE LastName ='Weissman' WITH USER_MODE];
  List<List<SObject>> searchList = [FIND 'map*' IN ALL FIELDS RETURNING Account (Id, Name), Contact, Opportunity, Lead];
  ```

  For information, see [SOQL and SOSL Queries](https://developer.salesforce.com/docs/platform/apex-dev/references/data/soql/langcon-apex-soql.md).

- A static or instance method invocation. For example:

  

  ```apex
  Assert.isTrue(true)
  myRenamingClass.replaceNames()
  changePoint(new Point(x, y))

  ```
