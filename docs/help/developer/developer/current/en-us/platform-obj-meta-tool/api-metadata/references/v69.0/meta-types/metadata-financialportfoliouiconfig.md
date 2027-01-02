---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a9d2b8db2c7c50145353abeb553ba51eef38bc368e7a3053c02481fef4988045
title: FinancialPortfolioUiConfig
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v69.0/meta-types/metadata-financialportfoliouiconfig.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-financialportfoliouiconfig.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f5116e1bf968b278d1b9dafb2f604568527b25a4087388bd3cf195a664b44132
products:
  - Salesforce Platform
---

# FinancialPortfolioUiConfig

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## Fields

### configurationData

- **Type:** string
- **Required:** No

### dataspace

- **Type:** string
- **Required:** No

### description

- **Type:** string
- **Required:** No
- **Description:** A description of this component. The description should explain the component's purpose and behavior so that administrators and developers understand when to use it.

### identityResolutionIdentifier

- **Type:** string
- **Required:** No

### isActive

- **Type:** boolean
- **Required:** Yes
- **Description:** Indicates whether this component is active (true) or inactive (false). Inactive components are deployed but not available for use at runtime.

### label

- **Type:** string
- **Required:** Yes
- **Description:** The label that identifies this component in the Salesforce UI and in metadata listings. Character limits and translation behavior follow the enclosing type.

