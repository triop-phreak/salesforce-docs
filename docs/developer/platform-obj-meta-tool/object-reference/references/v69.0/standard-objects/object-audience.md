---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c62401eab871013ed58a025b6a35aad63a6f2782662c38fa0f933e14db82ec82
title: Audience
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-audience.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-audience.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 832ec372c155c9d88ccacb70f8ce734d992e3d87ab779150fe765d99ab050d3c
products:
  - Salesforce Platform
---

# Audience

Represents an audience that is defined by criteria and can be assigned and used for targeting in an Experience Cloud site.

## Version

Introduced in API version 44.0.

## Supported Calls

`delete()`, `describeSObjects()`, `query()`, `retrieve()`, `update()`

## Fields

### AudienceName

- **Type:** string
- **Properties:** Filter, Group, Sort, Update
- **Description:** Name of the audience.

### ContainerId

- **Type:** reference
- **Properties:** Filter, Group, Sort
- **Description:** ID of the site or org that contains the audience. ContainerId is nillable in API versions 47.0 and earlier.
- **Relationship name:** Container
- **Relationship type:** polymorphic
- **Refers to:** [Network](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-network.html), [Organization](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-organization.html)

### Description

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort, Update
- **Description:** Description of the audience.

### DeveloperName

- **Type:** string
- **Properties:** Filter, Group, Sort, Update
- **Description:** The unique name of the audience in the API. This name can contain only underscores and alphanumeric characters, and must be unique in your org. It must begin with a letter, not include spaces, not end with an underscore, and not contain two consecutive underscores. This field is automatically generated, but you can supply your own value if you create the record using the API.

  **note:** When creating large sets of data, always specify a unique `DeveloperName` for each record. If no `DeveloperName` is specified, performance may slow while Salesforce generates one for each record.

  **note:** Only users with View DeveloperName OR View Setup and Configuration permission can view, group, sort, and filter this field.

### FormulaFilterType

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Introduced:** API version 44.0
- **Description:** Formula filter for the criteria used to define the audience.
- **Possible values:**
  - **AllCriteriaMatch** — AllCriteriaMatch — Matching all the conditions (AND).
  - **AnyCriterionMatches** — AnyCriterionMatches — Matching at least one condition (OR).
  - **CustomLogicMatches** — CustomLogicMatches — Matching condition logic (AND and OR) and numbered criteria groups. This value is available in API version 45.0 and later.

### Language

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description:** Language of the audience. Valid values are:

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
- **Properties:** Filter, Group, Sort, Update
- **Description:** Master label for the audience. This internal name doesn’t get translated.

