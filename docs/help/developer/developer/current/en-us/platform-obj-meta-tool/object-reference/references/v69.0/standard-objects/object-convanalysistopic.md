---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 51bc41ad6ea2c4108872e838abbd0157d7d1dadb3d499d18ba827313fda9b60b
title: ConvAnalysisTopic
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-convanalysistopic.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-convanalysistopic.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5c75d1bafbef95805f744fbc5b2fcfdb74c1e76319ab56af7fe3dde0b8b478c0
products:
  - Salesforce Platform
---

# ConvAnalysisTopic

Represents a topic generated from the Sales Signals refresh or run. For example, a product experiencing issues due to high pricing could be a topic identified through the analysis of multiple calls.

## Version

Introduced in API version 61.0.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules
- Users need the Sales Signals permission set and the Sales Signals feature must be enabled.

## Fields

### CallPercentage

- **Type:** double
- **Properties:** Create, Filter, Sort
- **Description:** Required. The percentage of calls that apply to a topic, out of the total number of calls that were analyzed.

### Category

- **Type:** string
- **Properties:** Create, Filter, Group, Sort
- **Description:** Required. A classification or grouping used to filter topics. This field is used in conjunction with `Keyword`.

### ConvAnalysisSummaryId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** Required. The conversation analysis summary associated with the topic.

This field is a relationship field.
- **Relationship name:** ConvAnalysisSummary
- **Relationship type:** masterdetail
- **Refers to:** [ConvAnalysisSummary](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-convanalysissummary.html)

### GenerationsIdentifier

- **Type:** string
- **Properties:** Create, Filter, Group, Sort
- **Description:** Required. The ID used to track the LLM-generated response for feedback purposes.

### Keyword

- **Type:** string
- **Properties:** Create, Filter, Group, Sort
- **Description:** Required. A specific word used in conjunction with `Category` to filter topics. For example, `Product:Salesforce`, where the keyword is Salesforce.

### MentionCount

- **Type:** int
- **Properties:** Create, Filter, Group, Sort
- **Description:** Required. The number of call insights associated with the topic.

### Order

- **Type:** int
- **Properties:** Create, Filter, Group, Sort
- **Description:** Required. A numerical value used to sort topics in a sequence.

### Summary

- **Type:** textarea
- **Properties:** Create, Update
- **Description:** Required. A detailed explanation of the topic.

### Title

- **Type:** string
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** Required. The title of the topic that describes it.

### TopicSentiment

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort
- **Introduced:** API version 62.0
- **Description:** The sentiment of the topic, whether it’s negative, neutral, or positive.

### TotalCalls

- **Type:** int
- **Properties:** Create, Filter, Group, Nillable, Sort
- **Introduced:** API version 62.0
- **Description:** The total number of calls analyzed for the topic.

### TotalCallsForCategoryKeyword

- **Type:** int
- **Properties:** Create, Filter, Group, Nillable, Sort
- **Introduced:** API version 62.0
- **Description:** The total number of calls analyzed for `category:keyword`. Multiple topics can be under a single `category:keyword`.

### TotalMentionsForCategoryKeyword

- **Type:** int
- **Properties:** Create, Filter, Group, Nillable, Sort
- **Introduced:** API version 62.0
- **Description:** The total number of mentions analyzed for `category:keyword`.

### TurnIdentifier

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort
- **Description:** UUID that is generated and used to track a group of LLM-generated content.

