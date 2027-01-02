---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0503dff361536ee2827f20e3c4eadbe9278720d7ba12880e2133605ef2f0c217
title: Class Variables
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-dev/references/v69.0/apex/classes/apex-classes-declaring-variables.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-classes-declaring-variables.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: dd98d8634ecf8318d261222948d217f2ff4ae0082df17bd7cb31f5f11f6ab737
products:
  - Salesforce Platform
---

# Class Variables

To declare a variable, specify the following:

- Optional: Modifiers, such as `public` or `final`, as well as `static`.
- Required: The data type of the variable, such as String or Boolean.
- Required: The name of the variable.
- Optional: The value of the variable.

Use the following syntax when defining a variable, where _data_type_, _variable_name_, and _value_ are placeholder values:



```apex
[public | private | protected | global] [final] [static] data_type variable_name
[= value]

```

For example:



```apex
      private static final Integer MY_INT;
      private final Integer i = 1;

```

## Versioned Behavior Changes

In API version 50.0 and later, scope and accessibility rules are enforced on Apex variables, methods, inner classes, and interfaces that are annotated with `@namespaceAccessible`. For accessibility considerations, see [NamespaceAccessible Annotation](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-classes-annotation-namespaceaccessible.md). For more information on namespace-based visibility, see [Namespace-Based Visibility for Apex Classes in Second-Generation Packages](https://developer.salesforce.com/docs/atlas.en-us.sfdx_dev.meta/sfdx_dev/sfdx_dev_unlocked_namespace_visibility.htm).
