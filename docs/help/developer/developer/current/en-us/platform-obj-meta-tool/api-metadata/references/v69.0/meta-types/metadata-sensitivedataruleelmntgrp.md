---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5ebde8267ea51d39d1758858b184025e23e37b290c42f310b388a83f19b0e7a9
title: SensitiveDataRuleElmntGrp
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v69.0/meta-types/metadata-sensitivedataruleelmntgrp.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-sensitivedataruleelmntgrp.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 58e08a026a6099e95df9cdbbe9e5630e85818cddff7cc91802c3c4c470674454
products:
  - Salesforce Platform
---
# SensitiveDataRuleElmntGrp

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## Fields

### channelName

- **Type:** string
- **Required:** Yes

### description

- **Type:** string
- **Required:** No
- **Description:** A description of this component. The description should explain the component's purpose and behavior so that administrators and developers understand when to use it.

### id

- **Type:** string
- **Required:** No

### masterLabel

- **Type:** string
- **Required:** Yes
- **Description:** The master label for this component. This display value is the internal label that isn't translated.

### sensitiveDataRuleElmnts

- **Type:** [SensitiveDataRuleElmnt[]](#sensitivedataruleelmnt-type)
- **Required:** No

## SensitiveDataRuleElmnt Type

### Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

### Fields

#### category

- **Type:** string
- **Required:** Yes

#### id

- **Type:** string
- **Required:** No

#### isEnabled

- **Type:** boolean
- **Required:** Yes

#### masterLabel

- **Type:** string
- **Required:** Yes
- **Description:** The master label for this component. This display value is the internal label that isn't translated.

#### type

- **Type:** string
- **Required:** Yes

