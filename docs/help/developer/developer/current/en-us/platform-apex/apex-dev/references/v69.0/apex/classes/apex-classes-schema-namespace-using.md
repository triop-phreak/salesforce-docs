---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b21b55e22039a572964876c482aabbb1aaf50ecf2472dba58c54c8c128c6ced1
title: Using the Schema Namespace
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-dev/references/v69.0/apex/classes/apex-classes-schema-namespace-using.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-classes-schema-namespace-using.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 34c81ce82b3de77c8478e94233e942beb89342c554a8abdfd0a22d8ef48fb39f
products:
  - Salesforce Platform
---

# Using the Schema Namespace

The `Schema` namespace provides classes and methods for working with schema metadata information. We implicitly import `Schema.*`, but you must fully qualify your uses of `Schema` namespace elements when they have naming conflicts with items in your unmanaged code. If your org contains an Apex class that has the same name as an sObject, add the `Schema` namespace prefix to the sObject name in your code.

You can omit the namespace when creating an instance of a schema class or when calling a schema method. For example, because the `DescribeSObjectResult` and `FieldSet` classes are in the `Schema` namespace, these code segments are equivalent.



```apex
Schema.DescribeSObjectResult d = Account.sObjectType.getDescribe();
Map<String, Schema.FieldSet> FSMap = d.fieldSets.getMap();

```

And:



```apex
DescribeSObjectResult d = Account.sObjectType.getDescribe();
Map<String, FieldSet> FSMap = d.fieldSets.getMap();

```

## Using the Schema Namespace for Disambiguation

Use `Schema.`_object_name_ to refer to an sObject that has the same name as a custom class. This disambiguation instructs the Apex runtime to use the sObject.



```apex
public with sharing class Account {
   public Integer myInteger;
}

// ...

// Create a standard Account object myAccountSObject
Schema.Account myAccountSObject = new Schema.Account();
// Create accountClassInstance, a custom class in your org
Account accountClassInstance = new Account();
myAccountSObject.Name = 'Snazzy Account';
accountClassInstance.myInteger = 1;
```

**See Also**

- [Using the System Namespace](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-classes-namespaces-and-invoking-methods.md)
