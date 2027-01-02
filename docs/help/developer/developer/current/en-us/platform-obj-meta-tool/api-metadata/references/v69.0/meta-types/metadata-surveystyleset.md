---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1bed05a42adc2c975c156afc59e0ccec984bc4a76fc9745719deb5dd2cd4a959
title: SurveyStyleSet
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v69.0/meta-types/metadata-surveystyleset.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-surveystyleset.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: beb966138e4793632f20dd8f8a3d99640e8f266414a0425c4b81920c9301103e
products:
  - Salesforce Platform
---
# SurveyStyleSet

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## Fields

### description

- **Type:** string
- **Required:** No
- **Description:** A description of this component. The description should explain the component's purpose and behavior so that administrators and developers understand when to use it.

### masterLabel

- **Type:** string
- **Required:** Yes
- **Description:** The master label for this component. This display value is the internal label that isn't translated.

### status

- **Type:** string
- **Required:** Yes

### surveyStyleSetStaticRsrcs

- **Type:** [SurveyStyleSetStaticRsrc[]](#surveystylesetstaticrsrc-type)
- **Required:** No

## SurveyStyleSetStaticRsrc Type

### Fields

#### developerName

- **Type:** string
- **Required:** No
- **Description:** The unique developer name of this component. Used as an API reference and must follow Salesforce identifier rules.

#### masterLabel

- **Type:** string
- **Required:** No
- **Description:** The master label for this component. This display value is the internal label that isn't translated.

#### resourceType

- **Type:** string
- **Required:** No

#### staticResource

- **Type:** string
- **Required:** No

#### status

- **Type:** string
- **Required:** No

