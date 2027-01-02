---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 21defb5a30cf923fd91f226999ac6f8feeb30ad4799f06693acfaa761ba233a5
title: UnifiedActivityInsight
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-unifiedactivityinsight.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-unifiedactivityinsight.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 917269c3d66cf398616340b50a01d6f7595139605860adb9c6bc0713594ca56d
products:
  - Salesforce Platform
---
# UnifiedActivityInsight

Represents an insight related to a unified activity.

## Version

Available for reports and dashboards in API version 59.0 and later.

## Supported Calls

`describeSObjects()`, `query()`

**note:** This object is available only for reporting. It isn’t supported for SOQL queries and APIs.

## Special Access Rules
- We’re retiring Einstein Activity Capture Activity 360 Reporting. Starting in Summer ’25, this object isn’t available with Einstein Activity Capture unless Activity 360 Reporting was enabled in your org in Spring ’25 or earlier. See Knowledge Article: [Einstein Activity Capture Activity 360 Reporting, Activity Metrics, Activities Dashboard Upcoming Retirement](https://help.salesforce.com/s/articleView?id=004633781&type=1)

## Fields

### ActivityId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** ID of the unified activity that this insight is associated with.

This field is a polymorphic relationship field.
- **Relationship name:** Activity
- **Relationship type:** relationship
- **Refers to:** [UnifiedActivity](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-unifiedactivity.html), [UnifiedEmail](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-unifiedemail.html), [UnifiedMeeting](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-unifiedmeeting.html), [UnifiedTask](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-unifiedtask.html), [UnifiedVideoCall](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-unifiedvideocall.html), [UnifiedVoiceCall](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-unifiedvoicecall.html)

### AggregatedKeywordOccurrences

- **Type:** int
- **Properties:** Filter, Nillable, Sort
- **Description:** The number of keyword occurrences that triggered this insight. This field is the sum of occurrences for all the attached UnifiedActivityInsightKeyword objects.

### InsightType

- **Type:** string
- **Properties:** Filter, Nillable, Sort
- **Description:** Type of the insight.

### OwnerId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** Optional. ID of the owner of the insight. Only user-scoped insights have owners (`Scope`=`USER`).

This field is a relationship field.
- **Relationship name:** Owner
- **Relationship type:** relationship
- **Refers to:** [User](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-user.html)

### Scope

- **Type:** picklist
- **Properties:** Filter, Nillable, Restricted picklist, Sort
- **Description:** The scope of the insight.
- **Possible values:**
  - **ORG**
  - **USER**

