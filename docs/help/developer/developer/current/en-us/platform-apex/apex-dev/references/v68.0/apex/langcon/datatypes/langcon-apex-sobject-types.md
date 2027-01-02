---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 88a25e5fc33c92fdb49ec0b3fbbbfdca1787f5250bbecb10d5b2abe39ed9fe7d
title: sObject Types
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-dev/references/v68.0/apex/langcon/datatypes/langcon-apex-sobject-types.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/langcon-apex-sobject-types.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ec978ed5f53a37e931272e0aecc36b22ee61ffc0df45814f9d0aa78002e58412
products:
  - Salesforce Platform
---

# sObject Types

An sObject variable represents a row of data and can only be declared in Apex using SOAP API name of the object.

For example:



```apex
Account a = new Account();
MyCustomObject__c co = new MyCustomObject__c();

```

Similar to SOAP API, Apex allows the use of the generic sObject abstract type to represent any object. The sObject data type can be used in code that processes different types of sObjects.

The `new` operator still requires a concrete sObject type, so all instances are specific sObjects. For example:



```apex
sObject s = new Account();

```

You can also use casting between the generic sObject type and the specific sObject type. For example:



```apex
// Cast the generic variable s from the example above
// into a specific account and account variable a
Account a = (Account)s;
// The following generates a runtime error
Contact c = (Contact)s;
```

Because sObjects work like objects, you can also have the following:



```apex
Object obj = s;
// and
a = (Account)obj;
```

DML operations work on variables declared as the generic sObject data type as well as with regular sObjects.

sObject variables are initialized to `null`, but can be assigned a valid object reference with the `new` operator. For example:



```apex
Account a = new Account();

```

Developers can also specify initial field values with comma-separated `name = value` pairs when instantiating a new sObject. For example:



```apex
Account a = new Account(name = 'Acme', billingcity = 'San Francisco');
```

For information on accessing existing sObjects from the Lightning Platform database, see “SOQL and SOSL Queries” in the _SOQL and SOSL Reference_.

**note:** The Lightning Platform assigns ID values automatically when an object record is initially inserted to the database for the first time. For more information see [Lists](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/langcon-apex-collections-lists.md).

## Custom Labels

Custom labels aren’t standard sObjects. You can’t create a new instance of a custom label. You can only access the value of a custom label using `system.label.`_label_name_. For example:



```apex
String errorMsg = System.Label.generic_error;
```

For more information on custom labels, see “Custom Labels” in Salesforce Help.
