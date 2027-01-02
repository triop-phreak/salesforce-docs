---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: fbcfe32a668b76b296796b7a07175bfe6756ab565dfc99576529954047227d56
title: AIInsightAction
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-aiinsightaction.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-aiinsightaction.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2ef672eed8433bc508c9b090c9fdb10f80bf52d935b3554f08a5063cb65ec40f
products:
  - Salesforce Platform
---

# AIInsightAction

Represents an Einstein prediction insight action.

An Einstein insight is created every time an Einstein feature, such as Prediction Builder, makes a prediction. An insight is represented by a root AIRecordInsight and the following child objects: AIInsightAction, AIInsightFeedback, AIInsightReason, and AIInsightValue.

AIInsightAction is a one-to-many child of AIRecordInsight. AIInsightAction contains information about predicted actions for this particular insight. AIInsightAction has one or more AIInsightValue children which contain predicted values for the action. For example, an AIInsightAction could represent a quick action, and have a child AIInsightValue with the recommended value used by the quick action.

## Version

Introduced in API version 47.0.

## Supported Calls

`describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`

## Special Access Rules
- Prediction insight objects are only available in orgs that have Einstein features, such as Prediction Builder or Case Classification, enabled.

## Fields

### ActionId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort
- **Description:** The unique ID of the associated action, such as the ID of a Macro.

This is a polymorphic relationship field.
- **Relationship name:** Action
- **Relationship type:** polymorphic
- **Refers to:** ActionEmail, ActionOutboundMessage, [ApexClass](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-apexclass.html), [AuraDefinitionBundle](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-auradefinitionbundle.html), BatchCalcJobDefinition, BatchProcessJobDefinition, [CustomNotificationType](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-customnotificationtype.html), DecisionMatrixDefinition, DecisionTableDatasetLink, DiscoveryGoal, ExpressionSetDefinition, ExternalDataTranObject, ExternalServiceOperation, FlowDefinition, GenAiPromptTemplate, LoyaltyProgramSetup, [Macro](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-macro.html), MktMLModelKit, QuickActionDefinition

### ActionName

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort
- **Description:** The ID of the action. For example, a value of “Case.SendEmail” indicates a send email quick action on Case.

### AiRecordInsightId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** The unique ID of the associated AIRecordInsight.

This is a relationship field.
- **Relationship name:** AiRecordInsight
- **Relationship type:** masterdetail
- **Refers to:** [AIRecordInsight](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-airecordinsight.html)

### Confidence

- **Type:** double
- **Properties:** Create, Filter, Nillable, Sort
- **Description:** Relative confidence strength of the generated prediction insight. Higher values (near 1.0) indicate stronger confidence.

### Name

- **Type:** string
- **Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description:** The name of the AIInsightAction.

### Type

- **Type:** picklist
- **Properties:** Create, Filter, Group, Restricted picklist, Sort
- **Description:** The type of action.
- **Possible values:**
  - **InvocableAction** — InvocableAction — Invocable Action
  - **Macro** — Macro
  - **QuickAction** — QuickAction — Quick action.
  - **StandardAction** — StandardAction — Standard Action. An example standard action would be to update a record.

## Usage

When an Einstein feature makes a prediction and saves the results, the following events happen in a single atomic operation:

- An AIRecordInsight record is created and populated with information about the prediction insight. AIInsightAction, AIInsightReason, and AIInsightValue records are also created and made children of the AIRecordInsight record.
- If the Einstein feature uses AI prediction fields, prediction result values are written to the target AI prediction field.
- An AIPredictionEvent platform event is created, and any subscriber to AIPredictionEvent is notified.

When Einstein writes prediction results back to AI prediction fields, record save custom logic, such as Apex triggers, workflow rules, and assignment rules, aren’t run. To add custom logic based on Einstein prediction results, use a platform event subscriber, such as Process Builder, to get notifications for AIPredictionEvents that contain references to Einstein insight objects.

Custom fields can’t be added to Einstein insight objects.

Einstein insights contain information about target fields and predicted value. Your org may have created Einstein predictions that are associated with target fields with field-level security restrictions. To control how users access Einstein insights records, use Salesforce data access features such as user profiles and permission sets.

