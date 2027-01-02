---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4798a3f4c2a2d076649c0e1a56aca2d85dcce952e968ed93ef5c471175060d2e
title: ConvDefDialogHourlyMetric
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-convdefdialoghourlymetric.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-convdefdialoghourlymetric.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0eedae9ae4deef9df746b27aa16038fcd05047735df2c516d3383e80cf91826f
products:
  - Salesforce Platform
---

# ConvDefDialogHourlyMetric

Represents an hourly metric record for a dialog within a conversation definition. It captures usage and performance data such as dialog entry points, metric type and value, session details, channel type, language, integration information, and goal outcomes recorded at a specific date and hour.

## Version

Introduced in API version 52.0.

## Supported Calls

`delete()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `retrieve()`, `undelete()`

## Fields

### Article

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 53.0
- **Description:** Identifier of the knowledge article associated with the dialog interaction recorded by this metric.

### ArticleName

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 53.0
- **Description:** Display name of the knowledge article associated with the dialog interaction recorded by this metric.

### BotDefinitionName

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** Name of the bot definition to which the conversation dialog belongs.

### ChannelType

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Description:** Categorizes the channel through which the conversation session was conducted.

### ConversationDefinitionId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** Reference to the BotVersion record representing the conversation definition associated with this metric. This is a relationship field.
- **Relationship name:** ConversationDefinition
- **Relationship type:** relationship
- **Refers to:** [BotVersion](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-botversion.html)

### DialogDefinitionId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** Reference to the ConversationDefinitionDialog record representing the specific dialog whose hourly metrics are captured. This is a relationship field.
- **Relationship name:** DialogDefinition
- **Relationship type:** relationship
- **Refers to:** ConversationDefinitionDialog

### DialogDefinitionName

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** Name of the dialog definition whose hourly performance is captured by this metric record.

### DialogEntryPoint

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Introduced:** API version 57.0
- **Description:** Categorizes the point at which the conversation entered the dialog, indicating how the dialog was initiated.

### GoalName

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 54.0
- **Description:** Name of the goal associated with the dialog interaction tracked by this metric.

### Hour

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** Hour of the day (0–23) within the metric date to which the aggregated data applies.

### IntegrationName

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 53.0
- **Description:** Name of the integration invoked during the dialog interaction recorded by this metric.

### IntegrationType

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Introduced:** API version 53.0
- **Description:** The type of integration invoked during the dialog interaction recorded by this metric.

### IntentLabel

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 55.0
- **Description:** Label of the intent detected or used during the dialog interaction recorded by this metric.

### IsSuccessful

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Description:** Indicates whether the dialog interaction or metric event being recorded was completed successfully.
- **Default value:** false

### Language

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Introduced:** API version 53.0
- **Description:** The combined language and locale ISO code, which controls the language of the Conversation Definition Dialog Hourly Metric.

### MetricDateTime

- **Type:** datetime
- **Properties:** Filter, Sort
- **Description:** Timestamp representing the date and time at which the metric data was recorded.

### MetricType

- **Type:** picklist
- **Properties:** Filter, Group, Restricted picklist, Sort
- **Description:** The type of dialog performance metric captured by this record.

### Name

- **Type:** string
- **Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description:** The name of the Conversation Definition Dialog Hourly Metric.

### ParentId

- **Type:** reference
- **Properties:** Filter, Group, Sort
- **Description:** Reference to the parent ConvDefDialogDailyMetric record that aggregates the daily totals for this hourly metric. This is a relationship field.
- **Relationship name:** Parent
- **Relationship type:** masterdetail
- **Refers to:** ConvDefDialogDailyMetric

### ParentSessionKey

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 56.0
- **Description:** Key identifying the parent conversation session to which this dialog metric is associated.

### SessionEndType

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Description:** Categorizes how the conversation session ended for the interaction tracked by this metric.

### SessionTransferType

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Description:** Categorizes the type of transfer that occurred during the conversation session tracked by this metric.

### StaticChoiceValue

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** Static choice value selected by the user during the dialog interaction recorded by this metric.

### Value

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** Numeric count or measurement representing the aggregated metric for the specified hour and metric type.

