---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 70d85c8b5718bfd7b83813181dbd49da421c08d44d0417beb3c36cecabeeeecc
title: UnifiedVoiceCall
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-unifiedvoicecall.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-unifiedvoicecall.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 059eab2cf085541264d0bbcfdda8b2a2940cea18e6f948b515a247e06e489a43
products:
  - Salesforce Platform
---
# UnifiedVoiceCall

Represents a voice call that is captured or synced from a VoiceCall or Task record.

## Version

Available for reports and dashboards in API version 59.0 and later.

## Supported Calls

`describeSObjects()`, `query()`, `retrieve()`

**note:** This object is available only for reporting. It isn’t supported for SOQL queries and APIs.

## Special Access Rules

We’re retiring Einstein Activity Capture Activity 360 Reporting. Starting in Summer ’25, this object isn’t available with Einstein Activity Capture unless Activity 360 Reporting was enabled in your org in Spring ’25 or earlier. See Knowledge Article: [Einstein Activity Capture Activity 360 Reporting, Activity Metrics, Activities Dashboard Upcoming Retirement](https://help.salesforce.com/s/articleView?id=004633781&type=1)

## Fields

### ActivityDateTime

- **Type:** dateTime
- **Properties:** Filter, Sort
- **Description:** The date and time of the activity in the Coordinated Universal Time (UTC) time zone.

### ActivitySubType

- **Type:** picklist
- **Properties:** Filter, Nillable, Restricted picklist
- **Description:** Provides standard subtypes to facilitate creating and searching for specific activity subtypes.
- **Possible values:**
  - **Captured**
  - **LegacyCall**
  - **Streamed**
  - **VoiceCall**

### ActivityType

- **Type:** picklist
- **Properties:** Filter, Nillable, Restricted picklist
- **Description:** The type of activity.

Possible value is `UnifiedVoiceCall`.

### CallDurationInSeconds

- **Type:** int
- **Properties:** Filter, Nillable
- **Description:** The duration of the voice call in seconds.

### DetailId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The ID of the object that contains detailed activity-specific information. The object depends on the activity type. For example, the detail for a Task activity is a Task object. The detail for an Event activity is an Event object.

This field is a relationship field.
- **Relationship name:** Detail
- **Relationship type:** relationship
- **Refers to:** [VoiceCall](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-voicecall.html)

### InternalEventKey

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** Reserved for internal use.

### IsInsightAvailable

- **Type:** boolean
- **Properties:** Defaulted on create, Filter
- **Description:** Indicates whether the activity has an insight associated with it (`true`) or not (`false`).
- **Default value:** false

### Snippet

- **Type:** string
- **Properties:** Nillable
- **Description:** An abbreviation of the voice call content. This field has a maximum length of 255 characters.

### Subject

- **Type:** string
- **Properties:** None
- **Description:** Contains the subject of the voice call.

