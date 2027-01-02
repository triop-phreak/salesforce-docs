---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: bfb2432fc35969905bc3c06ece5f4300b627f3791d6907a9b28ee21561da9b88
title: CommBlockOutTime
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v69.0/meta-types/metadata-commblockouttime.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-commblockouttime.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3b9b3bfc52129c540e8ef93a7429ed349e8039733d83224f8fb5825031102229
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

