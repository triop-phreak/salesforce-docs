---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f20f4f82a8ee1c7e1b0e1ab7f7f6ddf3f3ecebd6563f8420218116c5340a4062
title: ConvDefDialogDailyMetric
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-convdefdialogdailymetric.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-convdefdialogdailymetric.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5dc6e4317f946bb077ac38c5e155201a4cd41a43e95e4927e7c2291a2f970e99
products:
  - Salesforce Platform
---

# ConvDefDialogDailyMetric

Represents a daily metric record for a dialog within a conversation definition, capturing aggregated performance and usage data such as metric type, value, session details, channel type, intent, language, and goal outcomes for a specific dialog on a given date.

## Version

Introduced in API version 52.0.

## Supported Calls

`delete()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `retrieve()`, `undelete()`

## Fields

### Article

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 53.0
- **Description:** Identifier of the knowledge article associated with this dialog metric record.

### ArticleName

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 53.0
- **Description:** Display name of the knowledge article associated with this dialog metric record.

### BotDefinitionName

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** Name of the bot definition associated with the conversation dialog metric.

### ChannelType

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Description:** Categorizes the channel through which the bot conversation was conducted when this metric was recorded.

### ConversationDefinitionId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** ID of the conversation definition associated with the metric. This is a relationship field.
- **Relationship name:** ConversationDefinition
- **Relationship type:** relationship
- **Refers to:** [BotVersion](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-botversion.html)

### DialogDefinitionId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** ID of the conversation definition dialog associated with the metric. This is a relationship field.
- **Relationship name:** DialogDefinition
- **Relationship type:** relationship
- **Refers to:** ConversationDefinitionDialog

### DialogDefinitionName

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** Name of the conversation dialog definition to which this daily metric applies.

### DialogEntryPoint

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Introduced:** API version 57.0
- **Description:** Categorizes the point within the conversation flow at which the dialog was entered when this metric was captured.

### GoalName

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 54.0
- **Description:** Name of the conversation goal associated with this metric record.

### IntegrationName

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 53.0
- **Description:** Name of the integration invoked during the dialog session captured by this metric.

### IntegrationType

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Introduced:** API version 53.0
- **Description:** Categorizes the type of integration invoked during the dialog session captured by this metric.

### IntentLabel

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 55.0
- **Description:** Label of the intent recognized during the dialog session associated with this metric record.

### IsSuccessful

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Description:** Indicates whether the dialog session or measured interaction was completed successfully.
- **Default value:** false

### Language

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Introduced:** API version 53.0
- **Description:** The combined language and locale ISO code, which controls the language of the Conversation Definition Dialog Daily Metric.

### MetricDateTime

- **Type:** date
- **Properties:** Filter, Group, Sort
- **Description:** Date on which the daily metric was recorded.

### MetricType

- **Type:** picklist
- **Properties:** Filter, Group, Restricted picklist, Sort
- **Description:** Categorizes the kind of interaction or event being measured by this daily metric record.

### Name

- **Type:** string
- **Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description:** The name of the Conversation Definition Dialog Daily Metric.

### ParentSessionKey

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 56.0
- **Description:** Key identifying the parent session to which this dialog metric record belongs. The key associates nested or related session data with the metric record.

### SessionEndType

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Description:** Categorizes how the conversation session ended when this metric was captured.

### SessionTransferType

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Description:** The type of recipient to which the session was transferred.

### StaticChoiceValue

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** Value of the static choice selected by the user during the dialog interaction captured by this metric.

### Value

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** Numeric count or measurement representing the aggregated daily metric for the associated dialog and metric type.

