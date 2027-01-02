---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 140120612223a915a9db44a5b349765b863ed9964d7db008e59a638ef9604092
title: BusinessProcessDefinition
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-businessprocessdefinition.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-businessprocessdefinition.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d7af81cbcc691cff044ae6cbf8972de9f1e69a21d4143fccd15145452b433f1e
products:
  - Salesforce Platform
---

# BusinessProcessDefinition

Setup object that stores information about stages in a customer lifecycle map. The stages are associated with surveys and questions created using Salesforce Surveys.

## Version

Introduced in API version 48.0.

This object is reserved for internal use, and is available in API version 49.0 and later.

## Supported Calls

`describeSObjects()`, `query()`, `retrieve()`

## Fields

### BusinessProcessGroupId

- **Type:** reference
- **Properties:** Filter, Group, Sort
- **Description:** Unique identifier of the customer lifecycle map associated with the stage.

### DeveloperName

- **Type:** string
- **Properties:** Filter, Group, Sort
- **Description:** Developer name of the stage.

### Language

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Description:** The language of the MasterLabel.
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
- **Properties:** Filter, Group, Sort
- **Description:** Label of the stage.

### ProcessDescription

- **Type:** textarea
- **Properties:** Nillable
- **Description:** Description of the stage.

### SequenceNumber

- **Type:** int
- **Properties:** Filter, Group, Sort
- **Introduced:** API version 49.0
- **Description:** The position of the stage in the associated customer lifecycle map.

