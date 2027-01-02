---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 31be67aa49186131a134e46c150425b459c14146d8ac625c343262a441479f5c
title: ReferralIntakeConfiguration
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v69.0/meta-types/metadata-referralintakeconfiguration.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-referralintakeconfiguration.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ddd7a9b76a2595a40ad827bd6fedf6d7fe7406cdbfa071813e825f827e3731e2
products:
  - Salesforce Platform
---
# ReferralIntakeConfiguration

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## Fields

### contextDefinition

- **Type:** string
- **Required:** No

### description

- **Type:** string
- **Required:** No
- **Description:** A description of this component. The description should explain the component's purpose and behavior so that administrators and developers understand when to use it.

### isActive

- **Type:** boolean
- **Required:** Yes
- **Description:** Indicates whether this component is active (true) or inactive (false). Inactive components are deployed but not available for use at runtime.

### isConfigurationDataSynced

- **Type:** boolean
- **Required:** No

### label

- **Type:** string
- **Required:** Yes
- **Description:** The label that identifies this component in the Salesforce UI and in metadata listings. Character limits and translation behavior follow the enclosing type.

### masterLabel

- **Type:** string
- **Required:** Yes
- **Description:** The master label for this component. This display value is the internal label that isn't translated.

### omniscriptDefinition

- **Type:** string
- **Required:** No

