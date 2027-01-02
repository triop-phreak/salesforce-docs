---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c55d85ad5180579f7c9b30d086ecd5354cd7f17ea1eb7f02f0adf1f87763732c
title: AIApplicationConfig
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-aiapplicationconfig.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-aiapplicationconfig.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 66ae27c59c577f8d72d92e61b22a969e0ad23a6b210eae37b4b71594a38b9b9b
products:
  - Salesforce Platform
---
# AIApplicationConfig

Additional prediction information related to an AI application.

## Version

Introduced in API version 50.0.

## Supported Calls

`delete()`, `describeSObjects()`, `query()`, `retrieve()`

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
- **Description:** Specifies the namespace of the application config, if installed with a managed package.

