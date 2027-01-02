---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3f5b30818fd122d89f70e2739f11737563230288781966586dc5e8c8d0378d42
title: Type Resolution and System Namespace for Types
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-dev/references/v69.0/apex/classes/apex-classes-namespace-type-resolution.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-classes-namespace-type-resolution.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: fd88d6bb47e254aff7d8d4c93c59645cb97de2bed89085493117a0d3e2676e1e
products:
  - Salesforce Platform
---

# Type Resolution and System Namespace for Types

Because the type system must resolve user-defined types defined locally or in other classes, the Apex parser evaluates types as follows:

1.  For a type reference `TypeN`, the parser first looks up that type as a scalar type.
2.  If `TypeN` is not found, the parser looks up locally defined types.
3.  If `TypeN` still is not found, the parser looks up a class of that name.
4.  If `TypeN` still is not found, the parser looks up system types such as sObjects.

For the type `T1.T2` this could mean an inner type `T2` in a top-level class `T1`, or it could mean a top-level class `T2` in the namespace `T1` (in that order of precedence).
