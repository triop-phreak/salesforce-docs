---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 869362de3ef91bbe43097807a7a5087de79ea6a5c620bcf0ca6e3ae6afc99eac
title: SustainabilityScorecard
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/netzero-cloud-dev-guide/guides/netzero/standard-objects/sforce-api-objects-sustainabilityscorecard.md
canonical_url: https://developer.salesforce.com/docs/industries/netzero-cloud-dev-guide/guide/sforce-api-objects-sustainabilityscorecard.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 874bf234c9df562505bcf9114953d19f2af8f5d9149c3818c48985ba8d5962ca
products:
  - Net Zero
---

# SustainabilityScorecard

Represents information about the annual sustainability scorecard of third-party organizations whose data is used to calculate scope 3 emissions. This object is available in API version 54.0 and later.

## Supported Calls

**note:** SustainabilityScorecard is available to partner community users in Experience Cloud.

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules

## Fields

### AllocatedWaterCnsmpInM3

-   **Type**: double
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The allocated water consumption based on the water calculation method.

### AllocatedWaterDchgInM3

-   **Type**: double
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The allocated water discharged based on the water calculation method.

### AllocatedWaterWdrwInM3

-   **Type**: double
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The allocated water withdrawn based on the water calculation method.

### AllocationStatus

-   **Type**: picklist
-   **Properties**: Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort
-   **Description**: The allocation status of procurement items for the sustainability scorecard record.
-   **Default value**: `NOT_ALLOCATED`
-   **Possible values**:

    -   `ALLOCATED`—Allocated
    -   `IN_PROGRESS`—In Progress
    -   `NOT_ALLOCATED`—Not Allocated

### CompanyAnnualExpenditure

-   **Type**: double
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The amount spent by the company on the supplier.

### CompanyAnnualExpenditureEmssn

-   **Type**: double
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The annual spend-based scope 3 emissions of the company. This value is equal to the Final Scorecard Emissions when the scope 3 emissions calculation measure is spend based.

### CompanyEmissionsAllocationPct

-   **Type**: percent
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The percentage of emissions allocated by the supplier to the company.

### ConsumptionUnit

-   **Type**: picklist
-   **Properties**: Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: Specifies the unit of measure for the water consumed by the supplier.
-   **Default value**: `Liters`
-   **Possible values**:

    -   `Liters`
    -   `M3`—m3
    -   `Megaliters`
    -   `UkGallons`—UK Gallons
    -   `UsGallons`—US Gallons

### Description

-   **Type**: textarea
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The description for the sustainability scorecard.

### DischargeUnit

-   **Type**: picklist
-   **Properties**: Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: Specifies the unit of measure for the water discharged by the supplier.
-   **Default value**: `Liters`
-   **Possible values**:

    -   `Liters`
    -   `M3`—m3
    -   `Megaliters`
    -   `UkGallons`—UK Gallons
    -   `UsGallons`—US Gallons

### EmissionAllocationType

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: The type of emissions data being provided by the supplier. Supplier-Allocated Emissions indicates that the supplier has already allocated greenhouse gas emissions to your company. Total Supplier Emissions indicates that the emissions value is the total greenhouse gas emissions value of the supplier.
-   **Possible values**:

    -   `Supplier_Allocated_Emissions`—Supplier-Allocated Emissions
    -   `Total_Supplier_Emissions`—Total Supplier Emissions

### EndDate

-   **Type**: date
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The date until when the values in the sustainability scorecard record are valid.

### FinalScorecardEmissions

-   **Type**: double
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The final scope 3 emissions value that’s displayed based on the selected calculation measure.

### IsCurrentSupplierScorecard

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Indicates if this record is the current third party scorecard.
-   **Default value**: `false`

### LastReferencedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp for when the current user last viewed a record related to this record.

### LastViewedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp for when the current user last viewed this record. If this value is null, this record might only have been referenced (LastReferencedDate) and not viewed.

### Name

-   **Type**: string
-   **Properties**: Create, Filter, Group, idLookup, Sort, Update
-   **Description**: The name of the sustainability scorecard record.

### OrgWaterAllocPct

-   **Type**: percent
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The percentage of water activity allocated by the supplier to the organization.

### OwnerId

-   **Type**: reference
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: The ID of the user who owns this record. This is a polymorphic relationship field.
-   **Relationship Name**: Owner
-   **Relationship Type**: Lookup
-   **Refers To**: Group, User

### PercentageBasedEmissions

-   **Type**: double
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The annual scope 3 emissions of the company when the calculation measure is Emissions Percentage.

### ReportingDueDate

-   **Type**: date
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The date when the sustainability scorecard is due to be sent to a reporting body.

### ScienceBasedTargetStatus

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The status of the science-based target of the supplier.
-   **Possible values**:

    -   `Committed`
    -   `Declined`
    -   `Planning`
    -   `Target Set`

### Scope1Emissions

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The total scope 1 emissions value that’s provided by the supplier.

### Scope2LocationBasedEmissions

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The total scope 2 emissions value that’s provided by the supplier and calculated based on the location-based data of grid emissions.

### Scope2MarkedBasedEmissions

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The total scope 2 emissions value that’s provided by the supplier and calculated based on the utility-provided emissions data and allocated renewable energy.

### Scope3Emissions

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The total scope 3 emissions value that’s provided by the supplier based on the selected Scope3EmssnCalculationMeasure, which can be Percentage-Based, Revenue-Based, Spend-Based, or Supplier-Provided.

### Scope3EmssnCalculationMeasure

-   **Type**: picklist
-   **Properties**: Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: The measure that’s used to calculate scope 3 emissions.
-   **Default value**: `Spend_Based`
-   **Possible values**:

    -   `Percentage_Based`—Percentage Based
    -   `Revenue_Based`—Revenue Based
    -   `Spend_Based`—Spend Based
    -   `Supplier_Provided`—Supplier Provided

### ScopestoIncludeinCalc

-   **Type**: picklist
-   **Properties**: Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: The emissions scopes to include in the final scorecard calculations.
-   **Default value**: `SCOPE1_SCOPE2_MARKET_BASED`
-   **Possible values**:

    -   `SCOPE1_SCOPE2_LOCATION_BASED`—Scope 1 and Scope 2 Location-Based
    -   `SCOPE1_SCOPE2_LOCATION_BASED_SCOPE3`—Scope 1, Scope 2 Location-Based, and Scope 3
    -   `SCOPE1_SCOPE2_MARKET_BASED`—Scope 1 and Scope 2 Market-Based
    -   `SCOPE1_SCOPE2_MARKET_BASED_SCOPE3`—Scope 1, Scope 2 Market-Based, and Scope 3

### StartDate

-   **Type**: date
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The date from when the values in the sustainability scorecard record are valid.

### Status

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The status of the sustainability scorecard.
-   **Possible values**:

    -   `Complete`
    -   `New`
    -   `Supplier Declined to Report`
    -   `Supplier Details Awaited`
    -   `Supplier Needs Support`
    -   `Supplier Response Received`
    -   `Validated`

### SupplierAnnlRevenuePct

-   **Type**: percent
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The supplier's annual revenue percentage that's used in revenue-based water calculation.

### SupplierAnnualRevenue

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The annual revenue of the supplier.

### SupplierAnnualRevenueEmissions

-   **Type**: double
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The annual scope 3 emissions of the company when the calculation measure is Supplier Annual Revenue.

### SupplierClassification

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The classification of the related supplier based on the expenditure, importance, size, purchasing agreements, and other criteria.
-   **Possible values**:

    -   `Class A`
    -   `Class B`
    -   `Class C`
    -   `Class D`

### SupplierContactId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The primary contact of the supplier who’s responsible for providing the supplier’s sustainability details. This is a relationship field.
-   **Relationship Name**: SupplierContact
-   **Relationship Type**: Lookup
-   **Refers To**: Contact

### SupplierEmssnRdctnCmtType

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The type of climate commitment made by the supplier. A supplier committing to the 1.5° Celsius emissions reduction target must set targets across all the greenhouse gas scopes in line with 1.5° Celsius emission scenarios. A supplier committing to a net-zero emissions reduction target must set a long-term science-based target to reach net-zero value chain greenhouse gas emissions by no later than 2050. It must also set interim targets across all the relevant greenhouse gas scopes. The targets must be set in line with the criteria and recommendations of the Science Based Targets initiative.
-   **Possible values**:

    -   `1.5° Celsius`
    -   `2° Celsius`
    -   `Net Zero`
    -   `Other`
    -   `Well Below 2° Celsius`

### SupplierId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The supplier related to the sustainability scorecard record. This is a relationship field.
-   **Relationship Name**: Supplier
-   **Relationship Type**: Lookup
-   **Refers To**: Supplier

### SupplierProvidedEmissions

-   **Type**: double
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The annual scope 3 emissions of the company when the calculation measure is Supplier-Provided Emission Values.

### SupplierReportingScope

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The scope of sustainability reporting that can be done by the supplier.
-   **Possible values**:

    -   `Declined to Report`
    -   `Scope 1 and 2 Emissions`
    -   `Scope 1, 2, and 3 Emissions`
    -   `Scope 1, 2, and Partial Scope 3 Emissions`
    -   `Started Reporting`

### SupplierTier

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The relationship tier of the supplier. Tier 1 is for direct suppliers and tier 2 is for companies that supply tier 1 suppliers.
-   **Possible values**:

    -   `Tier 1`
    -   `Tier 2`

### SupplierWaterActvtyType

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: Specifies the type of supplier-provided water activity. "
-   **Possible values**:

    -   `AllocWaterActivity`—Allocated Water Activity
    -   `TotalWaterActivity`—Total Water Activity

### WaterCalculationMethod

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: Specifies the method that’s used to calculate an organization’s water activity.
-   **Possible values**:

    -   `PercentageBased`—Percentage Based
    -   `RevenueBased`—Revenue Based
    -   `SupplierProvided`—Supplier Provided

### WaterConsumptionValue

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The water consumed by the supplier.

### WaterDischargeValue

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The water discharged by the supplier.

### WaterWithdrawalValue

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The water withdrawn by the supplier.

### WithdrawalUnit

-   **Type**: picklist
-   **Properties**: Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: Specifies the unit of measure for the water withdrawn by the supplier.
-   **Default value**: `Liters`
-   **Possible values**:

    -   `Liters`
    -   `M3`—m3
    -   `Megaliters`
    -   `UkGallons`—UK Gallons
    -   `UsGallons`—US Gallons

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.



- [SustainabilityScorecardFeed](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_feed.htm)

    - : Feed tracking is available for the object.

- [SustainabilityScorecardHistory](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm)

    - : History is available for tracked fields of the object.



- [SustainabilityScorecardShare](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_share.htm)

    - : Sharing is available for the object.

