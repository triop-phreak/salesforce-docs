---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a6b23612b28e4137874270a6d30af3d0889325554497856bacced18ab3a8502c
title: SalesAIScoreModelFactor
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-salesaiscoremodelfactor.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-salesaiscoremodelfactor.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 008fccf8cadc2b54ee21efffab5fae605f7146119d200473ddebe3f89e4381ea
products:
  - Salesforce Platform
---
# SalesAIScoreModelFactor

Represents the factors that Sales Cloud Einstein uses to build a scoring model. Scoring models are used by features, such as Opportunity Scoring, to score individual records.

## Version

Introduced in API version 47.0.

## Supported Calls

`describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`

## Special Access Rules
- To see model factor information, users need a Sales Cloud Einstein license with the “View Scoring Model Factors” permission enabled. The permission isn’t enabled by default. As of the Spring ’20 release, Pardot and Sales Engagement users no longer have access to this object.

## Fields

### Factor

- **Type:** picklist
- **Properties:** Create, Filter, Group, Restricted picklist, Sort, Update
- **Description:** A factor that contributes to a scoring model. For example, a factor could indicate that an amount increase has a positive effect on an opportunity score (AmountIncreasePositive). Or, it could indicate that a change to the close date has a negative effect on an opportunity score (CloseDateChangeNegative).

### FactorSummaryOrgLanguage

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** Describes the factor in English. For example, the factor field value AmountChangePositive is summarized as “Amount change has positive effect”.

### Name

- **Type:** string
- **Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description:** The ID of the model factor. Currently, the name is a system-generated value.

### OperatorType

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description:** The operator used to analyze field values. For example, the factor HighSuccessLeadSource uses the Lead Source field as the primary source field. When building the scoring model, Einstein uses the Equals operator to determine `PrimarySourceFieldValue = Internet`. The other supported operator is `IsNull`.

### PrimarySourceFieldName

- **Type:** picklist
- **Properties:** Create, Filter, Group, Restricted picklist, Sort, Update
- **Description:** The name of the primary field used in the model factor. For example, the factor HighSuccessIndustry uses the account’s Industry as the primary field.

### PrimarySourceFieldValue

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** Information used to retrieve the PrimarySourceFieldValueText, such as a record ID or value.

### PrimarySourceFieldValueText

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The value of the primary source field used in the model factor. For example, the factor HighSuccessIndustry uses the account’s Industry as the primary field, and the value of the Industry field is manufacturing.

  **note:** This field’s value is retrieved from the `PrimarySourceFieldValue` field. If the `PrimarySourceFieldValue` field is a record ID, then `PrimarySourceFieldValueText` returns the name of the record. If `OperatorType` returns `isNull`, then `PrimarySourceFieldValue` returns `true` and `PrimarySourceFieldValueText` returns` null`.

### SalesAiScoreCycleId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** The ID of the score cycle used to generate model factors. Each score cycle can have multiple model factors associated to it.
- **Relationship name:** SalesAiScoreCycle
- **Relationship type:** relationship
- **Refers to:** [SalesAIScoreCycle](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-salesaiscorecycle.html)

### ScoreCorrelation

- **Type:** double
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** The strength between a model factor and a score. If score correlation value is closer to `+1`, it’s more likely that the model factor contributing toward a high score. If score correlation value is closer to `-1`, it’s more likely that the model factor is contributing toward a low score.

### SecondarySourceFieldName

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description:** The name of the secondary field used in the model factor. For example, the factor HighAmountActivity uses Task as the primary field and Event as the secondary field. Not all model factors use a secondary source field.

### SecondarySourceFieldValue

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 50.0
- **Description:** Information used to retrieve the SecondarySourceFieldValueText, such as a record ID or value. Not all model factors use a secondary source field.

### SecondarySourceFieldValueText

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 50.0
- **Description:** When the model factor is based on two source fields, this field represents the value of the secondary source field. For example, the factor HighSuccessMultipleSameFieldValue might use the opportunity’s related product as the primary field and pricebook as the secondary field. The product and pricebook names are indicated by the PrimarySourceFieldValueText and SecondarySourceFieldValueText, respectively. Not all model factors use a secondary source field.

  **note:** This field’s value is retrieved from the `SecondarySourceFieldValue` field. If the `SecondarySourceFieldValue` field is a record ID, then `SecondarySourceFieldValueText` returns the name of the record. If `OperatorType` returns `isNull`, then `SecondarySourceFieldValue` returns `true` and `SecondarySourceFieldValueText` returns` null`.

### Status

- **Type:** picklist
- **Properties:** Create, Filter, Group, Restricted picklist, Sort, Update
- **Description:** Determines whether the model factor is active or inactive.

## Usage

Use the SalesAIScoreModelFactor object to run a query that retrieves the latest highest influencing model factors.

```
SELECT Id,Factor,ScoreCorrelation,FactorSummaryOrgLanguage 
FROM SalesAIScoreModelFactor 
WHERE Status='Active' and SalesAIScoreCycle.CycleType='OpportunityScoreModeling' 
ORDER BY ScoreCorrelation desc
```

