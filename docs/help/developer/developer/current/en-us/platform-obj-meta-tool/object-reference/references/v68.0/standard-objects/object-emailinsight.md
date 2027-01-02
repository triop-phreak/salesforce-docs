---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 246cba84ee94232699feba8c42a0025383c200c65537fe73914d78008b920b80
title: EmailInsight
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-emailinsight.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-emailinsight.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b77cbc88e450700b279fe45c63ee329aec1bd46fa245b1d670097383ded06af7
products:
  - Salesforce Platform
---
# EmailInsight

Represents an insight generated from an email interaction. EmailInsights acts as a central place to store various types of insights related to email messages. The insights stored include status, type, and time of generation. Only certain types of insights can be created based on a pre-configured list of insight types.

## Version

Introduced in API version 63.0.

## Supported Calls

`describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`

## Special Access Rules
- EmailStream permission must be enabled.
- EmailStreamPref and SyncEmailToCoreActivity Org prefs must be enabled.
- To be able to see SyncEmailToCoreActivity preference, EACLegacyEmailSyncAWS Org permission, AnalyticsActivity, UnifiedActivities, and ActivityMetrics must be disabled. In addition, license to Standard Einstein Activity Capture and turning on Einstein Activity Capture and EmailInsights provisions the required permissions and preferences.

## Fields

### EmailMessageId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** Required. The ID of the email message the insight is generated for.

This field is a relationship field.
- **Relationship name:** EmailMessage
- **Relationship type:** relationship
- **Refers to:** [EmailMessage](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-emailmessage.html)

### GeneratedDate

- **Type:** datetime
- **Properties:** Create, Filter, Sort, Update
- **Description:** Required. The date and time when the insight was generated in the legacy system.

### InsightTypeDescription

- **Type:** textarea
- **Properties:** Create, Update
- **Description:** Required. Description of the insight type.

### InsightTypeIdentifier

- **Type:** string
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** Required. The ID of the insight type based on which the insight is generated.

### InsightTypeLabel

- **Type:** string
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** Required. The display name of the insight type.

### LegacyInsightIdentifier

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort, Update
- **Description:** Required. The unique ID of the insight that was generated and stored in the legacy system.

### Status

- **Type:** picklist
- **Properties:** Create, Defaulted on create, Filter, Group, Restricted picklist, Sort, Update
- **Description:** Required. The status of the insight record.

The default value is `Active`.
- **Possible values:**
  - **Active** — Active (default)
  - **Completed** — Completed
  - **Deprecated** — Deprecated
  - **Dismissed** — Dismissed
- **Default value:** Active

