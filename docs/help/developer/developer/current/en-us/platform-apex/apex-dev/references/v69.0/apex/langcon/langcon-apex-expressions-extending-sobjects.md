---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 01533fe5f7f6d90563d79ee4ebf7a6e7fe406921447175f6813ddf0274ea8b27
title: Expanding sObject and List Expressions
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-dev/references/v69.0/apex/langcon/langcon-apex-expressions-extending-sobjects.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/langcon-apex-expressions-extending-sobjects.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a87232d17743c33e9ec43cdd9b3e18b624ce28b5b02b2874afd259becd72db42
products:
  - Salesforce Platform
---

# Expanding sObject and List Expressions

As in Java, sObject and list expressions can be expanded with method references and list expressions, respectively, to form new expressions.

In the following example, a new variable containing the length of the new account name is assigned to `acctNameLength`.



```apex
Integer acctNameLength = new Account[]{new Account(Name='Acme')}[0].Name.length();
```

In the above, `new Account[]` generates a list.

The list is populated with one element by the `new` statement `{new Account(name='Acme')}`.

Item 0, the first item in the list, is then accessed by the next part of the string `[0]`.

The name of the sObject in the list is accessed, followed by the method returning the length `name.length()`.

In the following example, a name that has been shifted to lower case is returned. The SOQL statement returns a list of which the first element (at index 0) is accessed through `[0]`. Next, the Name field is accessed and converted to lowercase with this expression `.Name.toLowerCase()`.



```apex
String nameChange = [SELECT Name FROM Account WITH USER_MODE][0].Name.toLowerCase();

```
