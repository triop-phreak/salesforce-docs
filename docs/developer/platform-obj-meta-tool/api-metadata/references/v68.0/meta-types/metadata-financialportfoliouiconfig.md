---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f46b2d2b86f04cbcd98329055a0967e834c2d91f366cbc3053b48fce781506e4
title: FinancialPortfolioUiConfig
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v68.0/meta-types/metadata-financialportfoliouiconfig.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-financialportfoliouiconfig.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d296812c5e57d1f9fb4459392cf351e32999f7bde8b233a9fd88dc9a6408bc54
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

