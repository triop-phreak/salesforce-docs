---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7a907723e5593f289f79fa8fd4a174455168b0702b62687dc2d07a1daa347813
title: EmailInsightAction
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-emailinsightaction.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-emailinsightaction.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b328f79152061f154a8aa52f50d6d7747b2794ddc07c82178108ca74d2293129
products:
  - Salesforce Platform
---
# EmailInsightAction

Represents the actions that have been taken, or could be taken, in relation to email insights. It logs different types of actions and associated metadata, helping to track and manage the activities and decisions made based on email insights.

## Version

Introduced in API version 63.0.

## Supported Calls

`describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`

## Special Access Rules
- EmailStream permission must be enabled.
- EmailStreamPref and SyncEmailToCoreActivity Org prefs must be enabled.
- To be able to see SyncEmailToCoreActivity preference, EACLegacyEmailSyncAWS Org permission, AnalyticsActivity, UnifiedActivities, and ActivityMetrics must be disabled. In addition, license to Standard Einstein Activity Capture and turning on Einstein Activity Capture and EmailInsights provisions the required permissions and preferences.

## Fields

### ActionMetadata

- **Type:** textarea
- **Properties:** Create, Nillable, Update
- **Description:** The metadata for the action.

### EmailInsightId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** Required. The ID of the email insight where the action is applied.

This field is a relationship field.
- **Relationship name:** EmailInsight
- **Relationship type:** relationship
- **Refers to:** [EmailInsight](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-emailinsight.html)

### InsightAction

- **Type:** picklist
- **Properties:** Create, Defaulted on create, Filter, Group, Restricted picklist, Sort, Update
- **Description:** Required. The action that's taken on the email insight.

The default value is `EmailReply`.
- **Possible values:**
  - **CreateCalendarEvent** — CreateCalendarEvent
  - **CreateTaskWithDate** — CreateTaskWithDate
  - **EciCreateEmail** — EciCreateEmail
  - **EciScheduleMeetings** — EciScheduleMeetings
  - **EciSendEmail** — EciSendEmail
  - **EmailReply** — EmailReply (default)
  - **EmailReplyLater** — EmailReplyLater
  - **EmailReplyWithTemplate** — EmailReplyWithTemplate
  - **InsertFreeTime** — InsertFreeTime
  - **PostOnChatter** — PostOnChatter
  - **ViewCalendar** — ViewCalendar
  - **ViewContactProfile** — ViewContactProfile
- **Default value:** EmailReply

