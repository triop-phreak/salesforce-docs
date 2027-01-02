---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 95acfb5942151d9723b7c042270f39db8788f6528140f2edeca7aca4feb797a2
title: JsonAccess Annotation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-dev/references/v69.0/apex/classes/apex-classes-annotation-jsonaccess.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-classes-annotation-jsonaccess.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4367d6dda3fb4f52901a24b20796fedeb65863642f53c2b83c8070e5d65e1de9
products:
  - Salesforce Platform
---

# `JsonAccess` Annotation

The `@JsonAccess` annotation defined at Apex class level controls whether instances of the class can be serialized or deserialized. If the annotation restricts the JSON or XML serialization and deserialization, a runtime `JSONException` exception is thrown.

The `serializable` and `deserializable` parameters of the `@JsonAccess` annotation enforce the contexts in which Apex allows serialization and deserialization. You can specify one or both parameters, but you can’t specify the annotation with no parameters. The valid values for the parameters to indicate whether serialization and deserialization are allowed:

- `never`: never allowed
- `sameNamespace`: allowed only for Apex code in the same namespace
- `samePackage`: allowed only for Apex code in the same package (impacts only second-generation packages)
- `always`: always allowed for any Apex code

This example code shows an Apex class marked with the `@JsonAccess` annotation.



```apex
// SomeSerializableClass is serializable in the same package and deserializable in the wider namespace

@JsonAccess(serializable='samePackage' deserializable='sameNamespace')
public with sharing class SomeSerializableClass { }


// AlwaysDeserializable class is always deserializable and serializable only in the same namespace (default value from version 49.0 and later)

@JsonAccess(deserializable='always')
public with sharing class AlwaysDeserializable { }
```

## `JsonAccess` Considerations

- If an Apex class annotated with `JsonAccess` is extended, the extended class doesn’t inherit this property.
- If the `toString` method is applied on objects that mustn't be serialized, private data can be exposed. You must override the `toString` method on objects whose data must be protected. For example, serializing an object stored as a key in a Map invokes the `toString` method. The generated map includes key (string) and value entries, thus exposing all the fields of the object.

## Versioned Behavior Changes

In versions 48.0 and earlier, the default access for deserialization is `always` and the default access for serialization is `sameNamespace` to preserve the existing behavior. From version 49.0 onwards, the default access for both serialization and deserialization is `sameNamespace`.
