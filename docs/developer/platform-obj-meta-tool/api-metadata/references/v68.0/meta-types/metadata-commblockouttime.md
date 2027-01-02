---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 08040a3f5d8d2debf9ee1278227a173a2bd3ccb6d497fdda6e7c699981a00b07
title: CommBlockOutTime
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v68.0/meta-types/metadata-commblockouttime.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-commblockouttime.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8f50d9763274f9c266a4757f997c731b21c4eebce41d4c02e050053ab6372091
products:
  - Salesforce Platform
---
# CommBlockOutTime

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## Fields

### blockoutEndTime

- **Type:** string
- **Required:** Yes

### blockoutName

- **Type:** string
- **Required:** Yes

### blockoutStartTime

- **Type:** string
- **Required:** Yes

### communicationSubscription

- **Type:** string
- **Required:** No

### engagementChannelType

- **Type:** string
- **Required:** Yes

### isActive

- **Type:** boolean
- **Required:** Yes
- **Description:** Indicates whether this component is active (true) or inactive (false). Inactive components are deployed but not available for use at runtime.

### label

- **Type:** string
- **Required:** Yes
- **Description:** The label that identifies this component in the Salesforce UI and in metadata listings. Character limits and translation behavior follow the enclosing type.

### messagePurpose

- **Type:** string
- **Required:** No

### timezoneCalculationMethod

- **Type:** string
- **Required:** Yes

### timeZoneSidKey

- **Type:** string
- **Required:** No

