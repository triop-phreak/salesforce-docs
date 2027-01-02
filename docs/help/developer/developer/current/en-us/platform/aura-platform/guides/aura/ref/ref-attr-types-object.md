---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a7ae3687ca99cf19acdfda66f56fb2fa91167e655f221cd7a404b52de890cc10
title: Object Types
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/aura-platform/guides/aura/ref/ref-attr-types-object.md
canonical_url: https://developer.salesforce.com/docs/platform/aura-platform/guide/ref-attr-types-object.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: bd53fde459de3038bed665c1f4d68d2bca7b1db0e19fdc1e51cf5a002251ded9
products:
  - Salesforce Platform
---

# Object Types

An attribute can have a type corresponding to an Object. For example:



```nolang
<aura:attribute name="data" type="Object" />
```

**warning:** We recommend using `type="Map"` instead of `type="Object"` to avoid some deserialization issues on the server. For example, when an attribute of `type="Object"` is serialized to the server, everything is converted to a string. Deep expressions, such as `v.data.property` can throw an exception when they are evaluated as a string on the server. Using `type="Map"` avoids these exceptions for deep expressions, and other deserialization issues.

## Checking for Types

To determine a variable type, use `typeof` or a standard JavaScript method instead. The `instanceof` operator is unreliable due to the potential presence of multiple windows or frames.

**See Also**

- [Using Apex to Work with Salesforce Records](https://developer.salesforce.com/docs/platform/aura-platform/apex/apex-records.md)
