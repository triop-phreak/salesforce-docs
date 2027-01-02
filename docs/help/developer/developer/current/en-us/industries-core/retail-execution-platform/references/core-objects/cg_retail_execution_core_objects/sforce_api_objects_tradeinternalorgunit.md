---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d3f32d631f83221b184e2fa296e0e408a236a64d30e967cf060c8fd90408db47
title: TradeInternalOrgUnit
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-execution-platform/references/core-objects/cg_retail_execution_core_objects/sforce_api_objects_tradeinternalorgunit.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/sforce_api_objects_tradeinternalorgunit.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 975b213f1f435505c40d292c4ee53c6d7c704bb1aac87bae17251bef71002022
products:
  - Consumer Goods
---
# TradeInternalOrgUnit

Each row represents a trade-specific configuration for an internal organization unit, capturing accrual settings, account team member offsets, visit calendar setup, and tax jurisdiction used in retail execution and trade promotion management.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### AccountMemberEndOffset

**Type:** int

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The number of days between the end of the official account team member term and the end of sharing access.

### AccountMemberStartOffset

**Type:** int

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The number of days between the start of sharing access and the start of the official account team member term.

### AccrualDecimalPrcs

**Type:** picklist

**Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update

**Description:** This field controls the decimal precision for accrual calculations.

### AccrualStartDate

**Type:** date

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The start date for processing accruals related to a sales organization.

### AccrualUsageTag

**Type:** string

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** Identifies Trade Promotion Management accrual data and related sales organization.

### CalendarWeekStartDay

**Type:** picklist

**Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update

**Description:** Specifies the day the visit calendar starts in the mobile app.

Possible values are:

-   `Friday`
-   `Monday`
-   `Saturday`
-   `Sunday`
-   `Thursday`
-   `Tuesday`
-   `Wednesday`

### CalendarYearStartWeek

**Type:** picklist

**Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update

**Description:** Defines the calculation logic used to determine the first week of the calendar year. This configuration ensures that weekly planning cycles and reporting periods align with specific regional or organizational standards.

Possible values are:

-   `FirstFourDays`
-   `FirstFullWeek`
-   `FirstJanuary`

### DefaultWeekDayDistributionId

**Type:** reference

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The default week day share profile for the associated sales organization.

This is a relationship field.

**Relationship Name:** DefaultWeekDayDistribution

**Relationship Type:** Lookup

**Refers To:** WeekDayDistribution

### InternalOrganizationUnitId

**Type:** reference

**Properties:** Create, Filter, Group, Sort

**Description:** The Internal Organization Unit related to the trade internal organization unit.

This is a relationship field.

**Relationship Name:** InternalOrganizationUnit

**Relationship Type:** Master-Detail

**Refers To:** InternalOrganizationUnit

### IsAccrualEnabled

**Type:** boolean

**Properties:** Create, Defaulted on create, Filter, Group, Sort, Update

**Description:** Enable accruals for the sales organization.

### LastReferencedDate

**Type:** dateTime

**Properties:** Filter, Nillable, Sort

**Description:** The most recent date on which a user referenced this record.

### LastViewedDate

**Type:** dateTime

**Properties:** Filter, Nillable, Sort

**Description:** The most recent date on which a user viewed this record.

### Name

**Type:** string

**Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort

### TaxJurisdictionCode

**Type:** string

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** Identifies the specific tax jurisdiction governing the internal organization unit. This code is used to determine the appropriate tax rates and rules for pricing calculations and is required for mobile transaction printouts.

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

-   **[TradeInternalOrgUnitHistory](https://developer.salesforce.com/docs/atlas.en-us.retail_api.meta/retail_api/sforce_api_associated_objects_history.htm)**

    History is available for tracked fields of the object.
