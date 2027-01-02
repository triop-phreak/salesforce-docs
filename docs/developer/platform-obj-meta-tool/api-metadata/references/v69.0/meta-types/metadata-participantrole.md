---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7d27a0afe6a8596d5e0b1e7b4605851b160020c8127fc1d60215f25a457f9fb6
title: ParticipantRole
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v69.0/meta-types/metadata-participantrole.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-participantrole.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1d3a58c76f0b60274c345f61992d2801e44a74fab8e97fff0568d0af2be42df5
products:
  - Salesforce Platform
---
# ParticipantRole

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## File Suffix and Directory Location

ParticipantRole components are stored in the **participantRoles** directory. Files use the **.participantRole** file extension.

## Fields

### defaultAccessLevel

- **Type:** ParticipantRoleAccessLevel (enumeration of type string)
- **Required:** Yes

### isActive

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether this component is active (true) or inactive (false). Inactive components are deployed but not available for use at runtime.

### masterLabel

- **Type:** string
- **Required:** Yes
- **Description:** The master label for this component. This display value is the internal label that isn't translated.

### parentObject

- **Type:** string
- **Required:** Yes

