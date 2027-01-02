---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: afe0e35e554d2a13e6538ce2edad9be4ae1109e7d866a17909a8a8fb23dc1ed6
title: ConvIntelligenceSignalSubRule
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-convintelligencesignalsubrule.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-convintelligencesignalsubrule.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8414000c7ff7aa9295eff3b17c84f0f749c70c11325eec084b3ba33d7b1cfca2
products:
  - Salesforce Platform
---

# ConvIntelligenceSignalSubRule

Represents a condition (subrule) within a conversation intelligence signal rule.

## Version

Introduced in API version 56.0.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Special Access Rules
- This type requires an add-on license for Salesforce Voice for Amazon Connect, Salesforce Voice for Partner Telephony with Amazon Connect, Salesforce Voice for Partner Telephony, or Digital Engagement.

## Fields

### ConvIntelligenceSignalRuleId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** Unique ID of the conversation intelligence signal rule. This field is a relationship field.
- **Relationship name:** ConvIntelligenceSignalRule
- **Relationship type:** masterdetail
- **Refers to:** [ConvIntelligenceSignalRule](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-convintelligencesignalrule.html)

### OperandValue

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** Value of the signal type used to determine if the rule condition is met. For example, escalate_level_1.

### Operator

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description:** Filter logic operator used to determine if the rule condition is met.
- **Possible values:**
  - **Equals** — Equals
  - **GreaterThan** — GreaterThan
  - **LessThan** — LessThan
  - **NotEquals** — NotEquals

### Order

- **Type:** int
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** Order the condition appears in relation to the other conditions in the list, with zero (0) being the first condition listed. If `Type` is set to Keyword, the maximum value is 24. For all other `Type` values, the maximum value is 4. This value is used when applying filter logic to the rule.

### Type

- **Type:** picklist
- **Properties:** Create, Filter, Group, Restricted picklist, Sort, Update
- **Description:** Type of conversation intelligence signal used by the rule to determine whether to trigger an action. This value depends on the ConvIntelligenceSignalRule.ConversationChannelId and ConvIntelligenceSignalRule.Service values.

If `Service` is set to KeywordMatch,

If `Service` is set to AmazonConnectContactLens,

If `Service` is set to another value, contact your Salesforce representative for the conversation intelligence signal types available for your intelligence source.
- **Possible values:**
  - **Keyword** — Keyword — A word or group of words spoken or typed.
  - **Category** — Category — Category name defined in your telephony system.

