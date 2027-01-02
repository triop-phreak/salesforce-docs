---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: db551afab4f019f74b3ada62e770cb674d26a4a94440b51ea8ba5048f1df18fc
title: AssessmentIndicatorDefinition
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-execution-platform/references/core-objects/cg_retail_execution_core_objects/sforce_api_objects_assessmentindicatordefinition.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/sforce_api_objects_assessmentindicatordefinition.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9efeaaf5174142219548c237480e8d598268c3cd4b8e599f906933c2d3ef7e7c
products:
  - Consumer Goods
---
# AssessmentIndicatorDefinition

Define parameters or metrics that act as markers of compliance for partner visit tasks.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### AssessmentContext

**Type:** picklist

**Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update

**Description:** Specifies the context for the assessment shown.

Possible values are:

-   `InStore`
-   `Store`
-   `StoreInStore`

### AssessmentKpi

**Type:** picklist

**Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update

**Description:** Specifies the KPI to capture for the assessment.

Possible values are:

-   `AssetCondition`
-   `AssetLocation`
-   `AssetPlacement`
-   `AssetRating`
-   `AssetUsage`
-   `AssetVisibility`
-   `DisplayPlacement`
-   `DisplayQuality`
-   `Distribution`
-   `Facing`
-   `None`
-   `PriceSurvey`
-   `PromotionParticipation`

### DataLength

**Type:** double

**Properties:** Create, Filter, Nillable, Sort, Update

**Description:** The data length for text values.

### DataType

**Type:** picklist

**Properties:** Create, Defaulted on create, Filter, Group, Restricted picklist, Sort

**Description:** Type of data the assessment Indicator definition can hold. Possible values are: Boolean DateTime Decimal Number Percentage String Picklist Multi-Select Picklist

Possible values are:

-   `Boolean`
-   `DateTime`
-   `Decimal`
-   `Multi-Select Picklist`
-   `Number`
-   `Percentage`
-   `Picklist`
-   `String`

### DecimalScale

**Type:** double

**Properties:** Create, Filter, Nillable, Sort, Update

**Description:** The decimal scale for numeric values.

### DefaultComparisonRule

**Type:** picklist

**Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update

**Description:** The default rule for comparing the actual and target values of Retail Visit KPI.

### DefaultValue

**Type:** string

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The default value for the assessment indicator.

### Description

**Type:** textarea

**Properties:** Create, Filter, Nillable, Sort, Update

**Description:** Description of the assessment indicator definition.

### InternalOrganizationUnitId

**Type:** reference

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The internal organization unit associated with the assessment indicator definition.

This is a relationship field.

**Relationship Name:** InternalOrganizationUnit

**Relationship Type:** Lookup

**Refers To:** InternalOrganizationUnit

### IsActive

**Type:** boolean

**Properties:** Create, Defaulted on create, Filter, Group, Sort, Update

**Description:** Indicates whether the assessment indicator definition is active.

### IsCompetitorRelated

**Type:** boolean

**Properties:** Create, Defaulted on create, Filter, Group, Sort, Update

**Description:** Indicates whether the assessment has related competitor information.

### IsMediaCptrRqr

**Type:** boolean

**Properties:** Create, Defaulted on create, Filter, Group, Sort, Update

**Description:** Indicates whether user can capture media through the mobile app.

### LastReferencedDate

**Type:** dateTime

**Properties:** Filter, Nillable, Sort

**Description:** The most recent date on which a user referenced this record.

### LastViewedDate

**Type:** dateTime

**Properties:** Filter, Nillable, Sort

**Description:** The most recent date on which a user viewed this record.

### MaximumDatePolicy

**Type:** picklist

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The maximum date value that can be entered as an response for the assessment.

### MaximumValue

**Type:** int

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The maximum value that can be entered as an response for the assessment.

### MinimumDatePolicy

**Type:** picklist

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The minimum date value that can be entered as an response for the assessment.

### MinimumValue

**Type:** int

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The minimum value that can be entered as an response for the assessment.

### Name

**Type:** string

**Properties:** Create, Filter, Group, idLookup, Sort, Update

**Description:** The name of the assessment indicator definition that indicates the parameter to audit.

### OwnerId

**Type:** reference

**Properties:** Create, Defaulted on create, Filter, Group, Sort, Update

**Description:** ID of the assessment Indicator definition record owner.

This is a polymorphic relationship field.

**Relationship Name:** Owner

**Relationship Type:** Lookup

**Refers To:** Group, User

### PresetType

**Type:** picklist

**Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update

**Description:** Specifies the type of presetting that is done for responses of the assessment task definition.

Possible values are:

-   `LastValue`
-   `None`
-   `TargetValue`

### ShouldSavePresetValue

**Type:** boolean

**Properties:** Create, Defaulted on create, Filter, Group, Sort, Update

**Description:** Indicates whether the preset values must be saved for the assessment task during the visit.

### ShouldUseStepper

**Type:** boolean

**Properties:** Create, Defaulted on create, Filter, Group, Sort, Update

**Description:** Indicates whether the assessment indicator definition should use a stepper control for input.

### StepSize

**Type:** double

**Properties:** Create, Filter, Nillable, Sort, Update

**Description:** The incremental value of a stepper control.

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

-   **[AssessmentIndicatorDefinitionHistory](https://developer.salesforce.com/docs/atlas.en-us.retail_api.meta/retail_api/sforce_api_associated_objects_history.htm)**

    History is available for tracked fields of the object.

-   **[AssessmentIndicatorDefinitionOwnerSharingRule](https://developer.salesforce.com/docs/atlas.en-us.retail_api.meta/retail_api/sforce_api_associated_objects_ownersharingrule.htm)**

    Sharing rules are available for the object.

-   **[AssessmentIndicatorDefinitionShare](https://developer.salesforce.com/docs/atlas.en-us.retail_api.meta/retail_api/sforce_api_associated_objects_share.htm)**

    Sharing is available for the object.
