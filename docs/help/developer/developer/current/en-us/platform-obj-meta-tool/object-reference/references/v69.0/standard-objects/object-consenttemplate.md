---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c37afdb0b9ce48b937b0e1fa1cf358d51388635221385629fdf5c03a9e6b3846
title: ConsentTemplate
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-consenttemplate.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-consenttemplate.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 29dbd43800b3df4c27399755c8ac9392104b05605290dc66f0476c713c199b99
products:
  - Salesforce Platform
---

# ConsentTemplate

Represents a consent template.

## Version

Introduced in API version 68.0.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Special Access Rules
- Preference Center is required. Users with the Manage Preference Center user permission access consent templates.

## Fields

### Description

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** A description of the consent template. Maximum length is 255 characters.

### DeveloperName

- **Type:** string
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** The name of the consent template. Maximum length is 80 characters.

### IsActive

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Description:** Indicates whether the consent template is active.

The default value is `false`.
- **Default value:** false

### Language

- **Type:** picklist
- **Properties:** Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description:** The master language of the label. Maximum length is 40 characters.
- **Possible values:**
  - **da** — da — Danish
  - **de** — de — German
  - **en_US** — en_US — English
  - **es** — es — Spanish
  - **es_MX** — es_MX — Spanish (Mexico)
  - **fi** — fi — Finnish
  - **fr** — fr — French
  - **it** — it — Italian
  - **ja** — ja — Japanese
  - **ko** — ko — Korean
  - **nl_NL** — nl_NL — Dutch
  - **no** — no — Norwegian
  - **pt_BR** — pt_BR — Portuguese (Brazil)
  - **ru** — ru — Russian
  - **sv** — sv — Swedish
  - **th** — th — Thai
  - **zh_CN** — zh_CN — Chinese (Simplified)
  - **zh_TW** — zh_TW — Chinese (Traditional)

### MasterLabel

- **Type:** string
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** The label for the consent template. Maximum length is 80 characters.

### Type

- **Type:** picklist
- **Properties:** Create, Filter, Group, Restricted picklist, Sort, Update
- **Description:** The type of consent template.
- **Possible values:**
  - **basic** — basic
  - **channel** — channel
  - **data_cloud_subscription** — data_cloud_subscription — Subscription
  - **detailed** — detailed
  - **subscription** — subscription

