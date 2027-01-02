---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f53aca10c04bac8cca86a37584fdb293806262de12495ee9919db0b388f94608
title: DevopsTestProvider
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-devopstestprovider.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-devopstestprovider.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 581732a58f2594039a038128934952165cc62b60c92199160ef38eb424db8be4
products:
  - Salesforce Platform
---

# DevopsTestProvider

Stores the configuration and metadata of both internal and external testing providers integrated with the DevOps framework. It serves as a central registry of supported test providers, maintaining provider-specific information such as implementation identifiers, language settings, URLs, and integration details required to connect and manage external testing systems within DevOps processes.

## Version

Introduced in API version 67.0.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Fields

### ApexClassIdentifier

- **Type:** textarea
- **Properties:** Create, Nillable, Update
- **Description:** Stores the identifier of the Apex class used to implement the test provider integration.

### Description

- **Type:** textarea
- **Properties:** Create, Nillable, Update
- **Description:** Stores additional details or notes about the test provider.

### DeveloperName

- **Type:** string
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** Stores the unique developer name used to identify the test provider.

### Icon

- **Type:** textarea
- **Properties:** Create, Nillable, Update
- **Description:** Stores icon information or metadata associated with the test provider.

### Language

- **Type:** picklist
- **Properties:** Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description:** Specifies the localized language and regional locale code used for the test execution context or report generation. This ensures that any logs, system-generated error messages, or feedback from the DevOps pipeline stage are parsed and presented in the correct linguistic format.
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

### LearnMoreUrl

- **Type:** url
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** Stores a URL that provides additional information or documentation about the test provider.

### MasterLabel

- **Type:** string
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** Stores the display label of the test provider.

### NamespacePrefix

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** Stores the namespace prefix associated with the test provider package, if applicable.

### TestProviderUrl

- **Type:** url
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** Stores the URL used to access or integrate with the external test provider.

