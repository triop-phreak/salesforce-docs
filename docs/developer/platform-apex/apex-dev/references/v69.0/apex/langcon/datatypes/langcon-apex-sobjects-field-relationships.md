---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 52356dddf590f3fe3ee8887977bac9265173b4ac56e2e388bf55cb919d254a17
title: Accessing sObject Fields Through Relationships
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-dev/references/v69.0/apex/langcon/datatypes/langcon-apex-sobjects-field-relationships.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/langcon-apex-sobjects-field-relationships.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ea57a33e7ac0aa6c44716441825c3766a95fb44e25b1de1a1f0ec46b43142b64
products:
  - Salesforce Platform
---

# Accessing sObject Fields Through Relationships

sObject records represent relationships to other records with two fields: an ID and an address that points to a representation of the associated sObject. For example, the Contact sObject has both an `AccountId` field of type ID, and an `Account` field of type Account that points to the associated sObject record itself.

The ID field can be used to change the account with which the contact is associated, while the sObject reference field can be used to access data from the account. The reference field is only populated as the result of a SOQL or SOSL query (see note).

For example, the following Apex code shows how an account and a contact can be associated with one another, and then how the contact can be used to modify a field on the account:

**note:** To provide the most complete example, this code uses some elements that are described later in this guide:

- For information on `insert` and `update`, see [Insert Statement](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_dml_section.htm) and [Update Statement](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_dml_section.htm).



```apex
Account a = new Account(Name = 'Acme');
insert as user a;  // Inserting the record automatically assigns a
           // value to its ID field
Contact c = new Contact(LastName = 'Weissman');
c.AccountId = a.Id;
// The new contact now points at the new account
insert as user c;

// A SOQL query accesses data for the inserted contact,
// including a populated c.account field
c = [SELECT Account.Name FROM Contact WHERE Id = :c.Id WITH USER_MODE];

// Now fields in both records can be changed through the contact
c.Account.Name = 'salesforce.com';
c.LastName = 'Roth';

// To update the database, the two types of records must be
// updated separately
update as user c;         // This only changes the contact's last name
update as user c.Account; // This updates the account name
```

**note:** The expression `c.Account.Name`, and any other expression that traverses a relationship, displays slightly different characteristics when it is read as a value than when it is modified:

- When being read as a value, if `c.Account` is null, then `c.Account.Name` evaluates to `null`, but does _not_ yield a `NullPointerException`. This design allows developers to navigate multiple relationships without the tedium of having to check for null values.
- When being modified, if `c.Account` is null, then `c.Account.Name` _does_ yield a `NullPointerException`.

In SOSL, you would access data for the inserted contact in a similar way to the SELECT statement used in the previous SOQL example.



```apex
List<List<SObject>> searchList = [FIND 'Acme' IN ALL FIELDS RETURNING Contact(id,Account.Name)]
```

In addition, the sObject field key can be used with `insert`, `update`, or `upsert` to resolve foreign keys by external ID. For example:



```apex
Account refAcct = new Account(externalId__c = '12345');

Contact c = new Contact(Account = refAcct, LastName = 'Kay');

insert as user c;

```

This inserts a new contact with the `AccountId` equal to the account with the `external_id` equal to ‘12345’. If there is no such account, the insert fails.

**tip:** The following code is equivalent to the code above. However, because it uses a SOQL query, it is not as efficient. If this code was called multiple times, it could reach the execution limit for the maximum number of SOQL queries. For more information on execution limits, see [Execution Governors and Limits](https://developer.salesforce.com/docs/platform/apex-dev/limits/apex-gov-limits.md).



```apex
Account refAcct = [SELECT Id FROM Account WHERE externalId__c='12345' WITH USER_MODE];

Contact c = new Contact(Account = refAcct.Id);

insert as user c;

```
