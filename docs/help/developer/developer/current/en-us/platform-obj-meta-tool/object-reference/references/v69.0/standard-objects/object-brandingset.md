---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6fd52413be7004985b48d3d1ecb15e084d038641ffe5cc7d3f62aaa1875831e7
title: BrandingSet
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-brandingset.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-brandingset.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e88e8c01d0084a67390226e2a5b96bbdaf1c04952f0f5f061f4f6b98e7ca11b6
products:
  - Salesforce Platform
---

# BrandingSet

Represents the definition of a set of branding properties for an Experience Builder site, as defined in the Theme panel in Experience Builder.

## Version

Introduced in API version 40.0.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Special Access Rules
- The BrandingSet type is available when at least one of the following is enabled in your org: Digital Experiences, Surveys, or Lightning Experience. All users, including unauthenticated guest users, can access this type.

## Fields

### Description

- **Type:** textarea
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** A description of the set of branding properties.

### DeveloperName

- **Type:** string
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** Required. API name of the BrandingSet object.

### Language

- **Type:** picklist
- **Properties:** Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description:** The language used in the branding set.

### MasterLabel

- **Type:** string
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** Required. The user-facing label of the set of branding properties.

### NamespacePrefix

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The namespace prefix that is associated with this object. Each Developer Edition org that creates a managed package has a unique namespace prefix with a 15 character limit. You can refer to a component in a managed package by using the `namespacePrefix__componentName` notation. The namespace prefix can have one of the following values.

- In Developer Edition orgs, `NamespacePrefix` is set to the namespace prefix of the org for all objects that support it, unless an object is in an installed managed package. In that case, the object has the namespace prefix of the installed managed package. This field’s value is the namespace prefix of the Developer Edition org of the package developer.
- In orgs that aren’t Developer Edition orgs, `NamespacePrefix` is set only for objects that are part of an installed managed package. All other objects have no namespace prefix. `NamespacePrefix` is null if the publisher is Salesforce.

