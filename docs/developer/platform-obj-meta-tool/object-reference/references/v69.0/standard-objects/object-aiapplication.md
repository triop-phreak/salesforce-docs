---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9949dfe5e63cb7e2cc9ab6a68d81da36063e481c4b8c64c51dc17dc73de0e8a5
title: AIApplication
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-aiapplication.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-aiapplication.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e750adb2e9d984ba35d92a379db837f4a114ccc837e3ec17ae577bf368781996
products:
  - Salesforce Platform
---

# AIApplication

Represents an AI application such as Einstein Prediction Builder.

## Version

Introduced in API version 50.0.

## Supported Calls

`describeSObjects()`, `query()`, `retrieve()`

## Fields

### DeveloperName

- **Type:** string
- **Properties:** Filter, Group, Sort
- **Description:** The unique name of the object in the API. This name can contain only underscores and alphanumeric characters, and must be unique in your org. It must begin with a letter, not include spaces, not end with an underscore, and not contain two consecutive underscores. In managed packages, this field prevents naming conflicts on package installations. With this field, a developer can change the object’s name in a managed package and the changes are reflected in a subscriber’s organization.

**note:** Only users with View DeveloperName OR View Setup and Configuration permission can view, group, sort, and filter this field.

### Language

- **Type:** picklist
- **Properties:** Filter, Group, Restricted picklist, Sort
- **Description:** The language of the application.
- **Possible values:**
  - **da** — Danish
  - **de** — German
  - **en_US** — English
  - **es** — Spanish
  - **es_MX** — Spanish (Mexico)
  - **fi** — Finnish
  - **fr** — French
  - **it** — Italian
  - **ja** — Japanese
  - **ko** — Korean
  - **nl_NL** — Dutch
  - **no** — Norwegian
  - **pt_BR** — Portuguese (Brazil)
  - **ru** — Russian
  - **sv** — Swedish
  - **th** — Thai
  - **zh_CN** — Chinese (Simplified)
  - **zh_TW** — Chinese (Traditional)

### MasterLabel

- **Type:** string
- **Properties:** Filter, Group, Sort
- **Description:** Label that identifies the AI application throughout the Salesforce user interface.

### NamespacePrefix

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** Specifies the namespace of the application if installed with a managed package.

### Status

- **Type:** picklist
- **Properties:** Defaulted on create, Filter, Group, Restricted picklist, Sort
- **Description:** Status of the AI application.
- **Possible values:**
  - **Disabled**
  - **Enabled**
  - **Migrated**

### Type

- **Type:** picklist
- **Properties:** Filter, Group, Restricted picklist, Sort
- **Description:** The type of application.
- **Possible values:**
  - **PredictionBuilder**

