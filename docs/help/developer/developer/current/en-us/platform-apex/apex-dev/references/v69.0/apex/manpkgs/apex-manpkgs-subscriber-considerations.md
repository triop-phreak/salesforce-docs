---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 546e6738d4569817c35882d25d76f76e76ebffad405ba4668a1edea304533c00
title: Managed Apex Considerations for Package Subscribers
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-dev/references/v69.0/apex/manpkgs/apex-manpkgs-subscriber-considerations.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-manpkgs-subscriber-considerations.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1720b1996e783de30b0849d36e374577507fb368bfe2c1265feeaf7a5e77c659
products:
  - Salesforce Platform
---

# Managed Apex Considerations for Package Subscribers

As you use managed Apex, keep these considerations in mind.

- If a package developer deprecates a global Apex identifier in a managed package, you can only reference that identifier if you specify a package version between the creation and the deprecation of the identifier. Identifiers include global Apex methods, classes, exceptions, enums, interfaces, properties, and class variables. This behavior applies to both static and dynamic references, such as identifiers accessed with the [`Type.forName()`](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_type.htm#apex_System_Type_forName) method, the [`instanceof`](https://developer.salesforce.com/docs/platform/apex-dev/references/classes/apex-classes-keywords-instanceof.md) keyword, and the [ApexTypeImplementor](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_apextypeimplementor.htm) object.
- Similarly, if a package developer deletes a schema from a managed package, you can only reference the schema in Apex if you specify a package version before the deletion of the schema. This behavior applies to both static and dynamic references, such as objects and fields accessed with [`Schema.describe()`](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_schema.htm#apex_System_Schema_methods) methods.
