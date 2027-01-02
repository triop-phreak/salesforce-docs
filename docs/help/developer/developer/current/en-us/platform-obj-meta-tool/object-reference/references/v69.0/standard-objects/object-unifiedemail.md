---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5616271880d304bf4a9d08a13b65702b31ceffd877fef6b8fcc21e7f3e1376a3
title: UnifiedEmail
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-unifiedemail.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-unifiedemail.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: dc0fe9a11e8658bbdb4595e4fa7e965b5fe69fe60cd890f4cea5fed8e94a7377
products:
  - Salesforce Platform
---
# UnifiedEmail

Represents an email that was captured or synced from an EmailMessage or Task record.

**important:** Starting in Summer ’25, this object isn’t available unless Activity 360 Reporting was enabled in your org in Spring ’25 or earlier. See Knowledge Article: [Einstein Activity Capture Activity 360 Reporting, Activity Metrics, Activities Dashboard Upcoming Retirement](https://help.salesforce.com/s/articleView?id=004633781&type=1)

## Version

Available for reports and dashboards in API version 59.0 and later.

## Supported Calls

`describeSObjects()`, `query()`, `retrieve()`

**note:** This object is available only for reporting. It isn’t supported for SOQL queries and APIs.

## Special Access Rules
- Einstein Activity Capture and Activity 360 Reporting must be enabled.

## Fields

### ActivityDateTime

- **Type:** dateTime
- **Properties:** Filter, Sort
- **Description:** The date and time of the email in the Coordinated Universal Time (UTC) time zone.

### ActivitySubType

- **Type:** picklist
- **Properties:** Filter, Nillable, Restricted picklist
- **Description:** Always blank for this object.

### ActivityType

- **Type:** picklist
- **Properties:** Filter, Nillable, Restricted picklist
- **Description:** The type of activity.

Possible value is `UnifiedEmail`.

### DetailId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The ID of the object that contains detailed activity-specific information. The object depends on the activity type. For example, the detail for a Task activity is a Task object. The detail for an Event activity is an Event object. If the email was captured from Einstein Activity Capture, this field returns a blank value.

This field is a relationship field.
- **Relationship name:** Detail
- **Relationship type:** relationship
- **Refers to:** [EmailMessage](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-emailmessage.html)

### Direction

- **Type:** picklist
- **Properties:** Filter, Nillable, Restricted picklist
- **Description:** The direction in which the email was sent or received.
- **Possible values:**
  - **Inbound**
  - **Internal**
  - **Outbound**

### InternalEventKey

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** Reserved for internal use.

### IsInsightAvailable

- **Type:** boolean
- **Properties:** Defaulted on create, Filter
- **Description:** Indicates whether the activity has an insight associated with it (`true`) or not (`false`).
- **Default value:** false

### IsPrivate

- **Type:** boolean
- **Properties:** Defaulted on create Filter
- **Description:** Indicates whether the activity's sensitive fields (`Subject` and `Snippet`) are masked (`true`) or visible (`false`) for non-owners.
- **Default value:** false

### Snippet

- **Type:** string
- **Properties:** Nillable
- **Description:** An abbreviation of the email content. This field has a maximum length of 255 characters.

### Subject

- **Type:** string
- **Properties:** None
- **Description:** Contains the subject of the email.

