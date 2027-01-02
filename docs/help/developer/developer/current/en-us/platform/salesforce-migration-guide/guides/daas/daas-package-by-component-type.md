---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e7262de5cae3d4edd0d9e63bc2bf6ad5e8b2be41f65572731343fe1e970230d1
title: Specifying all Components of a Type
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/salesforce-migration-guide/guides/daas/daas-package-by-component-type.md
canonical_url: https://developer.salesforce.com/docs/platform/salesforce-migration-guide/guide/daas-package-by-component-type.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 66f7386763880abf6dd57e91feb931fedc2bf41dd0912c307c34eff6f6b5ff8c
products:
  - Salesforce Platform
---

# Specifying all Components of a Type

**note:** The Ant Migration Tool is retired with Spring ’24. The tool continues to function as-is for future API versions but isn’t updated with new functionality and isn’t supported. If Salesforce adds a new feature that is incompatible with Ant, the Ant Migration Tool won't be updated to support it. To manage metadata changes, switch to Salesforce CLI for a modern, supported developer experience.

To retrieve all components of a particular type, use the wildcard symbol (\*). For example, to retrieve all custom objects:

```xml
<?xml version="1.0" encoding="UTF-8"?>
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
    <types>
        <members>*</members>
        <name>CustomObject</name>
    </types>
    <version>68.0</version>
</Package>
```

The wildcard symbol does not apply to all metadata types. For example, using the wildcard with the `CustomObject` type name will not retrieve standard objects. To retrieve a standard object, you must explicitly name the object in package.xml. Likewise, if you want to retrieve custom fields defined on standard objects, you must name the object and field.

