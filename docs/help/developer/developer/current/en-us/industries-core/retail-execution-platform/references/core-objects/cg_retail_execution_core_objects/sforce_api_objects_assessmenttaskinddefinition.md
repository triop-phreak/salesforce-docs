---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 83503e98f9269c0eff69283f8bd5db3c3e53e2b3f0822b83adec5f80c7e4797c
title: AssessmentTaskIndDefinition
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-execution-platform/references/core-objects/cg_retail_execution_core_objects/sforce_api_objects_assessmenttaskinddefinition.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/sforce_api_objects_assessmenttaskinddefinition.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a929356ecd2d2c54405edb574ae292747896f98c0c80a7ebb563350b593e497b
products:
  - Consumer Goods
---
# AssessmentTaskIndDefinition

Associate an assessment indicator definition with an assessment task definition.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### AsmtAssociationType

**Type:** picklist

**Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update

**Description:** Specifies the assessment type to indicate if the assessment can be added or skipped for the visit.

Possible values are:

-   `CurrentVisit`
-   `NextVisit`
-   `None`

### AssessmentIndDefinitionId

**Type:** reference

**Properties:** Create, Filter, Group, Sort

**Description:** The assessment indicator definition that is associated with the assessment task.

This is a relationship field.

**Relationship Name:** AssessmentIndDefinition

**Relationship Type:** Master-Detail

**Refers To:** AssessmentIndicatorDefinition

### AssessmentTaskDefinitionId

**Type:** reference

**Properties:** Create, Filter, Group, Sort

**Description:** The assessment task that is associated with the assessment indicator definition.

This is a relationship field.

**Relationship Name:** AssessmentTaskDefinition

**Relationship Type:** Master-Detail

**Refers To:** AssessmentTaskDefinition

### AssessmentTimeSlotType

**Type:** picklist

**Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update

**Description:** Specifies the time of the day when the assessment is done.

Possible values are:

-   `EndOfDay`
-   `StartAndEndOfDay`
-   `StartOfDay`

### ConditionAsmtIndDefId

**Type:** reference

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The related assessment indicator definition.

This is a relationship field.

**Relationship Name:** ConditionAsmtIndDef

**Relationship Type:** Lookup

**Refers To:** AssessmentIndicatorDefinition

### ConditionComparisonOperator

**Type:** picklist

**Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update

**Description:** Specifies the conditional assessment operator that compares the conditional assessment answer with the actual answer of the conditonal assessment.

Possible values are:

-   `Contains`
-   `DoesNotContain`
-   `Equals`
-   `GreaterThan`
-   `GreaterThanEquals`
-   `In`
-   `LessThan`
-   `LessThanEquals`
-   `NotIn`

### ConditionDescription

**Type:** textarea

**Properties:** Filter, Nillable, Sort

**Description:** The description (formula) of the conditional assessment.

### ConditionScoreOperator

**Type:** picklist

**Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update

**Description:** The conditional assessment score operator that compares the score relevant answer with the actual answer of the current assessment.

Possible values are:

-   `Contains`
-   `DoesNotContain`
-   `Equals`
-   `GreaterThan`
-   `GreaterThanEquals`
-   `In`
-   `LessThan`
-   `LessThanEquals`
-   `NotIn`

### ConditionalAnswerDateTime

**Type:** dateTime

**Properties:** Create, Filter, Nillable, Sort, Update

**Description:** The date time answer of the conditional assessment's that determines whether the current assessment is shown.

### ConditionalAnswerDecimal

**Type:** double

**Properties:** Create, Filter, Nillable, Sort, Update

**Description:** The decimal answer of the conditional question's that determines whether the current assessment is shown.

### ConditionalAnswerNumber

**Type:** int

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The numeric answer of the conditional question's that determines whether the current assessment is shown.

### ConditionalAnswerString

**Type:** string

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The string answer of the conditional assessment's that determines whether the current assessment is shown.

### DisplayOrder

**Type:** int

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** Sequence of the assessment task definitions.

### HasCondAnswerBoolean

**Type:** boolean

**Properties:** Create, Defaulted on create, Filter, Group, Sort, Update

**Description:** Shows the current assessment only if the conditional assessment's answer is a specific boolean value (True/False).

### HasScoreAnswerBoolean

**Type:** boolean

**Properties:** Create, Defaulted on create, Filter, Group, Sort, Update

**Description:** Inidicates the score relevant boolean answer for the current assessment.

### IsExcluded

**Type:** boolean

**Properties:** Create, Defaulted on create, Filter, Group, Sort, Update

**Description:** Indicates whether the assessment is applicable for the assessment task definition.

### IsMandatory

**Type:** boolean

**Properties:** Create, Defaulted on create, Filter, Group, Sort, Update

**Description:** Indicates whether the response to the assessment is required.

### IsScoreRelevant

**Type:** boolean

**Properties:** Create, Defaulted on create, Filter, Group, Sort, Update

**Description:** Specifies if the conditional assessment is score relevant.

### LastReferencedDate

**Type:** dateTime

**Properties:** Filter, Nillable, Sort

**Description:** The most recent date on which a user referenced this record.

### LastViewedDate

**Type:** dateTime

**Properties:** Filter, Nillable, Sort

**Description:** The most recent date on which a user viewed this record.

### MerchandisingSectCategory

**Type:** picklist

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** A Merchandising Category is the broad, top-level grouping of a Point of Sale location.

### MerchandisingSectSubcategory

**Type:** picklist

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** A Merchandising Sub-Category is the specific, detailed configuration within a Merchandising Category.

Possible values are:

-   `Freezer`
-   `Refrigerator`
-   `Shelf`

### Name

**Type:** string

**Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort

**Description:** Unique identification of the assessment task indicator definition.

### PresetType

**Type:** picklist

**Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update

**Description:** Specifies the type of presetting that is done for responses of the assessment task indicatore definition.

Possible values are:

-   `LastValue`
-   `None`
-   `TargetValue`

### Score

**Type:** int

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The conditional assessment score.

### ScoreAnswerDateTime

**Type:** dateTime

**Properties:** Create, Filter, Nillable, Sort, Update

**Description:** Inidicates the score relevant date time answer for the current assessment.

### ScoreAnswerDecimal

**Type:** double

**Properties:** Create, Filter, Nillable, Sort, Update

**Description:** Inidicates the score relevant decimal answer for the current assessment.

### ScoreAnswerNumber

**Type:** int

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** Inidicates the score relevant numeric answer for the current assessment.

### ScoreAnswerString

**Type:** string

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** Inidicates the score relevant string answer for the current assessment.

### ShouldSavePresetValue

**Type:** boolean

**Properties:** Create, Defaulted on create, Filter, Group, Sort, Update

**Description:** Indicates whether the preset values must be saved for the assessment task during the visit.

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

-   **[AssessmentTaskIndDefinitionHistory](https://developer.salesforce.com/docs/atlas.en-us.retail_api.meta/retail_api/sforce_api_associated_objects_history.htm)**

    History is available for tracked fields of the object.
