---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7e094b1cc168b4d3caf56056c4e069cbd4096e70d9e4027ccb21f81d925518ed
title: Using SOQL Queries That Return One Record
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-dev/references/v68.0/apex/data/soql/langcon-apex-soql-single-row.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/langcon-apex-soql-single-row.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: fb57da71345e0ea1a4b06c3efeb210d57160b435989bf238652b8a715745febd
products:
  - Salesforce Platform
---

# Using SOQL Queries That Return One Record

SOQL queries can be used to assign a single sObject value when the result list contains only one element.

When the L-value of an expression is a single sObject type, Apex automatically assigns the single sObject record in the query result list to the L-value. A runtime exception results if zero sObjects or more than one sObject is found in the list. For example:



```apex
List<Account> accts = [SELECT Id FROM Account WITH USER_MODE];

// These lines of code are only valid if one row is returned from
// the query. Notice that the second line dereferences the field from the
// query without assigning it to an intermediary sObject variable.
Account acct = [SELECT Id FROM Account WITH USER_MODE];
String name = [SELECT Name FROM Account WITH USER_MODE].Name;

```

This usage is supported with the following Apex types, methods, or operators:

- `Database.query` method.
- Safe Navigation Operator. See [Safe Navigation Operator](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/langCon_apex_SafeNavigationOperator.htm).
- Null Coalescing Operator. See [Null Coalescing Operator](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/langCon_apex_NullCoalescingOperator.htm).
- `Map.values`.

  **warning:** Although currently supported, Salesforce recommends against using this feature with `Map.values`.
