---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4770d436badf106bd05c025f42b39a1114148573cd558382d833491230a90782
title: PricingActionParameters
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v69.0/meta-types/metadata-pricingactionparameters.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-pricingactionparameters.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d301b09c9183f125822db417702113f26a99c3633d9dffc4be435df663458c04
products:
  - Salesforce Platform
---
# PricingActionParameters

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## File Suffix and Directory Location

PricingActionParameters components are stored in the **pricingActionParameters** directory. Files use the **.pricingActionParameters** file extension.

## Fields

### contextDefinition

- **Type:** string
- **Required:** Yes

### contextMapping

- **Type:** string
- **Required:** Yes

### developerName

- **Type:** string
- **Required:** Yes
- **Description:** The unique developer name of this component. Used as an API reference and must follow Salesforce identifier rules.

### effectiveFrom

- **Type:** dateTime
- **Required:** Yes

### effectiveTo

- **Type:** dateTime
- **Required:** No

### masterLabel

- **Type:** string
- **Required:** Yes
- **Description:** The master label for this component. This display value is the internal label that isn't translated.

### objectName

- **Type:** string
- **Required:** No

### pricingProcedure

- **Type:** string
- **Required:** No

