---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2c6bf47ed4bfb465f307e4d55b069cdb27a58f18c0c3aa688e942e4a283d3a44
title: Namespace Prefix
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-dev/references/v68.0/apex/classes/apex-classes-namespace-prefix.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-classes-namespace-prefix.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6304cc312bcde67c39138c5cb78930e6fecbded75187f3cee7d16eb682bb1f9b
products:
  - Salesforce Platform
---

# Namespace Prefix

The Salesforce application supports the use of _namespace prefixes_. Namespace prefixes are used in managed AppExchange packages to differentiate custom object and field names from names used by other organizations.

**important:** When creating a namespace, use something that’s useful and informative to users. However, don’t name a namespace after a person (for example, by using a person's name, nickname, or private information). Once namespaces are assigned, they cannot be changed.

After a developer registers a globally unique namespace prefix and registers it with AppExchange registry, external references to custom object and field names in the developer's managed packages take on the following long format, where _namespace_prefix_ and _obj_or_field_name_ are placeholder values.



```apex
 namespace_prefix__obj_or_field_name__c
```

These fully qualified names can be onerous to update in working SOQL or SOSL statements, and Apex once a class is marked as “managed”. Therefore, Apex supports a default namespace for schema names. When looking at identifiers, the parser assumes that the namespace of the current object is the namespace of all other objects and fields unless otherwise specified. Therefore, a stored class must refer to custom object and field names directly (using _obj_or_field_name_`__c`) for those objects that are defined within its same application namespace.

In managed package Apex, that default resolution can cause duplicate field name errors if a subscriber creates a local custom field with the same API name as a packaged field. To control how unqualified and namespace-qualified field names resolve in dynamic SOQL, see [Prevent Field Name Collisions in Managed SOQL Queries](https://developer.salesforce.com/docs/platform/apex-dev/references/manpkgs/apex-manpkgs-dynamic-soql.md).

**tip:** Only use namespace prefixes when referring to custom objects and fields in managed packages that have been installed to your organization from the AppExchange.

## Using Namespaces When Invoking Package Methods

To invoke a method that is defined in a managed package, Apex allows fully qualified identifiers of the form shown here, where _namespace_prefix_, _class_, _method_, and _args_ are placeholder values.



```apex
 namespace_prefix.class.method(args)
```

## Versioned Behavior Changes

In API version 34.0 and later, Schema.DescribeSObjectResult on a custom SObjectType includes map keys prefixed with the namespace, even if the namespace is that of currently executing code. If you work with multiple namespaces and generate runtime describe data, make sure that your code accesses keys correctly using the namespace prefix.

- [Using the System Namespace](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-classes-namespaces-and-invoking-methods.md)

- [Using the Schema Namespace](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-classes-schema-namespace-using.md)


    The `Schema` namespace provides classes and methods for working with schema metadata information. We implicitly import `Schema.*`, but you must fully qualify your uses of `Schema` namespace elements when they have naming conflicts with items in your unmanaged code. If your org contains an Apex class that has the same name as an sObject, add the `Schema` namespace prefix to the sObject name in your code.

- [Namespace, Class, and Variable Name Precedence](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-classes-namespace-precedence.md)

- [Type Resolution and System Namespace for Types](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-classes-namespace-type-resolution.md)
