---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 978141a054086518b0a34404cab8c50a7574f7bae552c76e836c4ef46a81a83e
title: PathAssistantStepInfo
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-tooling/references/v69.0/tooling-objects/tooling-pathassistantstepinfo.md
canonical_url: https://developer.salesforce.com/docs/platform/api-tooling/references/tooling-objects/tooling-pathassistantstepinfo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8910f849f5f84115a4d9f3c5069f192e029374ffde04e7867bcb262305d82b93
products:
  - Salesforce Platform
---

# PathAssistantStepInfo

Represents guidance for a step on a Path.

## Version

Introduced in API version 36.0.

## Supported SOAP API Calls

`describeSObjects()`, `query()`, `retrieve()`, `update()`

## Supported REST API Methods

`GET`, `HEAD`, `PATCH`, `Query`

## Fields

### DeveloperName

- **Type:** string
- **Required:** No
- **Properties:** Filter, Group, Sort, Update
- **Description:** The unique name of the path guidance information.

### Info

- **Type:** textarea
- **Required:** No
- **Properties:** Filter, Nillable, Sort, Update
- **Description:** The text of the guidance displayed to the user in the user interface.

### Language

- **Type:** picklist
- **Required:** No
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description:** The language of the path. Valid values are:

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
  - **en_US** — English
  - **de** — German
  - **es** — Spanish
  - **fr** — French
  - **it** — Italian
  - **ja** — Japanese
  - **sv** — Swedish
  - **ko** — Korean
  - **zh_TW** — Chinese (Traditional)
  - **zh_CN** — Chinese (Simplified)
  - **pt_BR** — Portuguese (Brazil)
  - **nl_NL** — Dutch
  - **da** — Danish
  - **th** — Thai
  - **fi** — Finnish
  - **ru** — Russian
  - **es_MX** — Spanish (Mexico)
  - **no** — Norwegian

### MasterLabel

- **Type:** string
- **Required:** No
- **Properties:** Filter, Group, Sort, Update
- **Description:** Label for this path guidance information record.

