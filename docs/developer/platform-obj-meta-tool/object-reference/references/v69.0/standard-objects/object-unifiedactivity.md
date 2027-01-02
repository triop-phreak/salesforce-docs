---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 44063523db426a01439f3023d41cd62ff65d1ac424bd6dc6ed9630dbb55876c1
title: UnifiedActivity
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-unifiedactivity.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-unifiedactivity.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4e333b28791b23e5933443ce504aa1395fdb1f86c6ccd9ac7693927477d39d6d
products:
  - Salesforce Platform
---
# UnifiedActivity

Represents an activity that is automatically captured from Einstein Activity Capture (EAC) or other activity data, such as calls, manually logged tasks, and emails. This object consists of fields common to all types of activity-related objects such as Event, Task, EmailMessage, VoiceCall, VideoCall, and so on.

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
- **Possible values:**
  - **UnifiedActivity**
  - **UnifiedEmail**
  - **UnifiedMeeting**
  - **UnifiedTask**
  - **UnifiedVideoCall**
  - **UnifiedVoiceCall**

### DetailId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The ID of the object that contains detailed activity-specific information. The object depends on the activity type. For example, the detail for a Task activity is a Task object. The detail for an Event activity is an Event object.

This field is a polymorphic relationship field.
- **Relationship name:** Detail
- **Relationship type:** relationship
- **Refers to:** [EmailMessage](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-emailmessage.html), [Event](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-event.html), [Task](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-task.html), [VideoCall](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-videocall.html), [VoiceCall](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-voicecall.html)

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
- **Description:** An abbreviation of the activity body or description. This field has a maximum length of 255 characters.

### Subject

- **Type:** string
- **Properties:** None
- **Description:** Contains the subject of the task or event.

