---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: eeaa336bd0f5ddfffb6e259fb17040d49f2185323c904943d728146e0e33c671
title: BriefcaseDefinition
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-briefcasedefinition.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-briefcasedefinition.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 963cad32bcdcd67ee537b98fcada5367c57fb5868f44e43d73ab1195b35726ad
products:
  - Salesforce Platform
---

# BriefcaseDefinition

Represents a briefcase definition. A briefcase makes selected records available for users to view when they’re offline in the Salesforce Field Service mobile app for iOS and Android.

## Version

Introduced in API version 50.0.

## Special Access Rules
- This object is read-only.
- Briefcase objects are available in orgs that have Briefcase Builder and Field Service enabled.

## Supported Calls

`describeSObjects()`, `query()`, `retrieve()`

## Packaging Considerations

An org can have up to 5 briefcases. Installed briefcases are counted against this limit. You can’t install a package that includes a briefcase if your org already has 5 briefcases. When a managed package includes a briefcase, the only changes allowed for the briefcase are activating or deactivating and assigning users or groups to the briefcase.

## Fields

### Description

- **Type:** textarea
- **Properties:** Filter, Nillable, Sort
- **Description:** Description of the briefcase definition. Limited to 1024 characters.

### DeveloperName

- **Type:** string
- **Properties:** Filter, Group, Sort
- **Description:** The unique name of the object in the API. This name can contain only underscores and alphanumeric characters, and must be unique in your org. It must begin with a letter, not include spaces, not end with an underscore, and not contain two consecutive underscores. In managed packages, this field prevents naming conflicts on package installations. With this field, a developer can change the object’s name in a managed package and the changes are reflected in a subscriber’s organization. Limited to 80 characters. Label is **Name**.

  **note:** Only users with View DeveloperName OR View Setup and Configuration permission can view, group, sort, and filter this field.

### IsActive

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Description:** Indicates whether the briefcase is available for use (`true`) or not (`false`). Label is **Active**.

### Language

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Description:** The language for the briefcase. This field defaults to the user's language unless the org is multi-language enabled. Specifies the language of the labels returned.

Possible values are:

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
- **Properties:** Filter, Group, Sort
- **Description:** The master label for the briefcase. This internal label doesn’t get translated. Limited to 80 characters.

### NamespacePrefix

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The namespace prefix that is associated with this object. Each Developer Edition org that creates a managed package has a unique namespace prefix. Limit: 15 characters. You can refer to a component in a managed package by using the `namespacePrefix__componentName` notation.

The namespace prefix can have one of the following values.

- In Developer Edition orgs, `NamespacePrefix` is set to the namespace prefix of the org for all objects that support it, unless an object is in an installed managed package. In that case, the object has the namespace prefix of the installed managed package. This field’s value is the namespace prefix of the Developer Edition org of the package developer.
- In orgs that are not Developer Edition orgs, `NamespacePrefix` is set only for objects that are part of an installed managed package. All other objects have no namespace prefix.

### SyncDate

- **Type:** datetime
- **Properties:** Filter, Nillable, Sort
- **Introduced:** API version 65.0

### SyncStatus

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Introduced:** API version 65.0

### SyncStatusInfo

- **Type:** textarea
- **Properties:** Nillable
- **Introduced:** API version 65.0

### Type

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Introduced:** API version 55.0

## Usage

Use this object to query a briefcase or a list of briefcases with selected records and user assignments. For example:

```
SELECT Id, Description FROM BriefcaseDefinition
WHERE Id in (SELECT BriefcaseId FROM BriefcaseRule 
WHERE TargetEntity='Account') 
AND Id in (SELECT BriefcaseId FROM BriefcaseAssignment where UserOrGroupId='00GR0000000VtwUMAS')
```

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [BriefcaseDefinitionChangeEvent](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-change-event.md): Introduced in API version 55.0.

