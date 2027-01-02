---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ee3f2ba90079acfb6c464133d2b2959cba1f8ef42113a341dc48cd9103159dd4
title: NavigationLinkSet
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-navigationlinkset.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-navigationlinkset.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e9311ed387f60d88cce06e7bf36edbb01904d980b3bf27ed4c4251d33d295dc3
products:
  - Salesforce Platform
---
# NavigationLinkSet

Represents the navigation menu in an Experience Cloud site. A navigation menu consists of items that users can click to go to other parts of the site.

## Version

Introduced in API version 35.0.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Special Access Rules
- Navigation menus are available only in Experience Cloud sites created using Experience Builder templates. To use navigation menus in LWR templates, you must build a custom navigation menu component.

## Fields

### DeveloperName

- **Type:** string
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** The unique name of the object in the API. This name can contain only underscores and alphanumeric characters, and must be unique in your org. It must begin with a letter, not include spaces, not end with an underscore, and not contain two consecutive underscores. In managed packages, this field prevents naming conflicts on package installations. With this field, a developer can change the object’s name in a managed package and the changes are reflected in a subscriber’s organization.

### Language

- **Type:** picklist
- **Properties:** Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description:** Language for the navigation menu. Valid values are:

- Chinese (Simplified): `zh_CN`
- Chinese (Traditional): `zh_TW`
- Danish: `da`
- Dutch: `nl_NL`
- English: `en_US`
- Finnish: `fi`
- French: `fr`
- German: `de`
- Italian: `it`
- Japanese: `ja`
- Korean: `ko`
- Norwegian: `no`
- Portuguese (Brazil): `pt_BR`
- Russian: `ru`
- Spanish: `es`
- Spanish (Mexico): `es_MX` Spanish (Mexico) defaults to Spanish for customer-defined translations.
- Swedish: `sv`
- Thai: `th` The Salesforce user interface is fully translated to Thai, but Help is in English.
- **Possible values:**
  - **zh_CN** — zh_CN
  - **zh_TW** — zh_TW
  - **da** — da
  - **nl_NL** — nl_NL
  - **en_US** — en_US
  - **fi** — fi
  - **fr** — fr
  - **de** — de
  - **it** — it
  - **ja** — ja
  - **ko** — ko
  - **no** — no
  - **pt_BR** — pt_BR
  - **ru** — ru
  - **es** — es
  - **es_MX** — es_MX
  - **sv** — sv
  - **th** — th

### MasterLabel

- **Type:** string
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** Label for the navigation menu.

### NamespacePrefix

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 47.0
- **Description:** The namespace prefix that is associated with this object. Each Developer Edition org that creates a managed package has a unique namespace prefix. Limit 15 characters. You can refer to a component in a managed package by using the namespacePrefix__componentName notation. The namespace prefix can have one of the following values. In Developer Edition orgs, NamespacePrefix is set to the namespace prefix of the org for all objects that support it, unless an object is in an installed managed package. In that case, the object has the namespace prefix of the installed managed package. This field's value is the namespace prefix of the Developer Edition org of the package developer. In orgs that are not Developer Edition orgs, NamespacePrefix is set only for objects that are part of an installed managed package. All other objects have no namespace prefix.

### NetworkId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort
- **Description:** ID of the Experience Cloud site.
- **Relationship name:** Network
- **Relationship type:** polymorphic
- **Refers to:** CommunityTemplateDefinition, [Network](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-network.html)

