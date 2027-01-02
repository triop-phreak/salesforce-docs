---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b942be55133fd9e875859fed744132d03f1dff7eb57858de5033dad8b02630d8
title: Rebate Program Rebate Type DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-rebateprogramrebatetypedmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-rebateprogramrebatetypedmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 49c0bed2a7ff7a1c777371ad1b83a1823964bf891480a9b6e085fbf3a8059fba
products:
  - Data 360
---
# Rebate Program Rebate Type DMO

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `RebateProgramRebateType_std__dlm`  
**Category:** Unassigned  
**Availability:** Available in 262 and later versions  
**Primary Key Field:** Id  

## Relationships

- **RebateProgramId** has a FOREIGNKEY relationship with the [Rebate Program DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-rebateprogramdmo-dmo.md) `Id` field.
- **UnitOfMeasureId** has a FOREIGNKEY relationship with the [Unit of Measure DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-unitofmeasuredmo-dmo.md) `Id` field.


## Fields

- [AccrualCalculationMethod](#accrualcalculationmethod)
- [AccrualRate](#accrualrate)
- [AggregateObjectName](#aggregateobjectname)
- [AggregationCriteriaText](#aggregationcriteriatext)
- [BenefitQualifierFieldName](#benefitqualifierfieldname)
- [CalculationBasis](#calculationbasis)
- [CalculationMethod](#calculationmethod)
- [CalculationType](#calculationtype)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [CreatedDateTime](#createddatetime)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [EffectiveCalculationStartDate](#effectivecalculationstartdate)
- [FilterAction](#filteraction)
- [FilterCriteriaText](#filtercriteriatext)
- [FilterLogicText](#filterlogictext)
- [GrowthFrequency](#growthfrequency)
- [GrowthMeasureDimension](#growthmeasuredimension)
- [GrowthQualifierDimension](#growthqualifierdimension)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [IsIntegratable](#isintegratable)
- [IsInTransitQtyApplicable](#isintransitqtyapplicable)
- [IsPriorMeasureField](#ispriormeasurefield)
- [IsPriorQualifierField](#ispriorqualifierfield)
- [KQ_Id](#kq_id)
- [KQ_RebateProgramId](#kq_rebateprogramid)
- [KQ_UnitOfMeasureId](#kq_unitofmeasureid)
- [LastCalcAggCriteriaDateTime](#lastcalcaggcriteriadatetime)
- [LastModifiedDateTime](#lastmodifieddatetime)
- [MeasureFieldName](#measurefieldname)
- [ProductFilterType](#productfiltertype)
- [RebateMeasureType](#rebatemeasuretype)
- [RebateProgramId](#rebateprogramid)
- [RebateTypeName](#rebatetypename)
- [Status](#status)
- [UnitOfMeasureId](#unitofmeasureid)
- [ValidityDurationNumber](#validitydurationnumber)

### AccrualCalculationMethod

- **Field API Name:** `AccrualCalculationMethod__c`
- **Data Type:** TEXT
- **Description:** Specific the calculation method of accrual amount. If not specified, calculatio method or payout will be used.

### AccrualRate

- **Field API Name:** `AccrualRate__c`
- **Data Type:** DOUBLE
- **Description:** The accrual rate for the program rebate type.

### AggregateObjectName

- **Field API Name:** `AggregateObjectName__c`
- **Data Type:** TEXT
- **Description:** Name of the custom aggregation entity.

### AggregationCriteriaText

- **Field API Name:** `AggregationCriteriaText__c`
- **Data Type:** TEXT
- **Description:** Stores the PoS Aggregate Criteria in JSON format, which will be consumed in the batch transform.

### BenefitQualifierFieldName

- **Field API Name:** `BenefitQualifierFieldName__c`
- **Data Type:** TEXT
- **Description:** Represents an attribute in the aggregate object whose value will be used, in conjunction with Aggregate Field and RebateTypeBenefit Field attributes from the PgmRebateTypBnftMapping entity, to determine the Benefit Value from the Program Rebate Type Benefit entity.

### CalculationBasis

- **Field API Name:** `CalculationBasis__c`
- **Data Type:** TEXT
- **Description:** Specifies the type of payout for the program rebate type.

### CalculationMethod

- **Field API Name:** `CalculationMethod__c`
- **Data Type:** TEXT
- **Description:** Specifies the rule for calculating rebate benefits.

### CalculationType

- **Field API Name:** `CalculationType__c`
- **Data Type:** TEXT
- **Description:** Type of calculation for the rebate type like per unit, per transaction, formula, Growth etc

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### CreatedDateTime

- **Field API Name:** `CreatedDateTime__c`
- **Data Type:** DATETIME
- **Description:** The date and time when this record was created.

### DataSourceId

- **Field API Name:** `DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### EffectiveCalculationStartDate

- **Field API Name:** `EffectiveCalculationStartDate__c`
- **Data Type:** DATEONLY
- **Description:** The date from which the rebate calculation period begins for the given Rebate Type.

### FilterAction

- **Field API Name:** `FilterAction__c`
- **Data Type:** TEXT
- **Description:** Stores the filter logic for the rebate type filter conditions

### FilterCriteriaText

- **Field API Name:** `FilterCriteriaText__c`
- **Data Type:** TEXT
- **Description:** Stores the rebate type filter definition in JSON format, which will be consumed by the calc object.

### FilterLogicText

- **Field API Name:** `FilterLogicText__c`
- **Data Type:** TEXT
- **Description:** Contains the Filter Criteria options that are offered - AND, OR, Custom.

### GrowthFrequency

- **Field API Name:** `GrowthFrequency__c`
- **Data Type:** TEXT
- **Description:** Frequency at which Growth Calculation will happen.

### GrowthMeasureDimension

- **Field API Name:** `GrowthMeasureDimension__c`
- **Data Type:** TEXT
- **Description:** Defines the unit of measure used to calculate the rebate measure for growth.

### GrowthQualifierDimension

- **Field API Name:** `GrowthQualifierDimension__c`
- **Data Type:** TEXT
- **Description:** Defines the unit of measure used to evaluate the qualifier threshold for growth-based rebates.

### Id

- **Field API Name:** `Id__c`
- **Data Type:** TEXT
- **Description:** Primary Key

### InternalOrganizationId

- **Field API Name:** `InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### IsIntegratable

- **Field API Name:** `IsIntegratable__c`
- **Data Type:** BOOLEAN
- **Description:** This field will determine if the rebate type record is of type template or not, based on which the record will be available for association to opportunity/contract.

### IsInTransitQtyApplicable

- **Field API Name:** `IsInTransitQtyApplicable__c`
- **Data Type:** BOOLEAN
- **Description:** Eligibility to consider in transit quantity or not.

### IsPriorMeasureField

- **Field API Name:** `IsPriorMeasureField__c`
- **Data Type:** BOOLEAN
- **Description:** Indicates whether the measure field value should be sourced from the prior period.

### IsPriorQualifierField

- **Field API Name:** `IsPriorQualifierField__c`
- **Data Type:** BOOLEAN
- **Description:** Indicates whether the qualifier field value should be sourced from the prior period.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_RebateProgramId

- **Field API Name:** `KQ_RebateProgramId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for RebateProgramId

### KQ_UnitOfMeasureId

- **Field API Name:** `KQ_UnitOfMeasureId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for UnitOfMeasureId

### LastCalcAggCriteriaDateTime

- **Field API Name:** `LastCalcAggCriteriaDateTime__c`
- **Data Type:** DATETIME
- **Description:** Stores the DateTime value indicating when the Aggregation Criteria was last calculated.

### LastModifiedDateTime

- **Field API Name:** `LastModifiedDateTime__c`
- **Data Type:** DATETIME
- **Description:** The date and time when this record was last modified.

### MeasureFieldName

- **Field API Name:** `MeasureFieldName__c`
- **Data Type:** TEXT
- **Description:** Stores the reference to the aggregate object that will be used for rebate amount calculations based on the measure type selected and the benefit value fetched.

### ProductFilterType

- **Field API Name:** `ProductFilterType__c`
- **Data Type:** TEXT
- **Description:** Specifies the Criteria to be applied for the products present in Program Rebate Type Prduct Filter Entity

### RebateMeasureType

- **Field API Name:** `RebateMeasureType__c`
- **Data Type:** TEXT
- **Description:** Type of rebate e.g volume, revenue etc

### RebateProgramId

- **Field API Name:** `RebateProgramId__c`
- **Data Type:** TEXT
- **Description:** Reference to RebateProgram

### RebateTypeName

- **Field API Name:** `RebateTypeName__c`
- **Data Type:** TEXT
- **Description:** Name

### Status

- **Field API Name:** `Status__c`
- **Data Type:** TEXT
- **Description:** Default : Active

### UnitOfMeasureId

- **Field API Name:** `UnitOfMeasureId__c`
- **Data Type:** TEXT
- **Description:** The unit of measure associated with the program rebate type.

### ValidityDurationNumber

- **Field API Name:** `ValidityDurationNumber__c`
- **Data Type:** DOUBLE
- **Description:** Duration for which the inventory is eligible for price protection/Duration of inventory eligibility for price protection
