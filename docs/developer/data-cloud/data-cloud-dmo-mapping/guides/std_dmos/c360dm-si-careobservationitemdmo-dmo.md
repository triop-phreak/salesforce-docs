---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: dff076f6cc2baa1bebec95cd84aa1053ebe058db3467ee9adb46bf5d3fc7890d
title: Care Observation Item DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-careobservationitemdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-careobservationitemdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: bc6f80b7379421846870cef36d15152dae25fca6d67116422b7439781a6474e9
products:
  - Data 360
---
# Care Observation Item DMO

## Object Properties

**Object API Name:** `ssot__CareObservationItem__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **ObservedValueUnit** has a FOREIGNKEY relationship with the [Unit of Measure DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-unitofmeasuredmo-dmo.md) `Id` field.
- **ObservedValueCodeId** has a FOREIGNKEY relationship with the [Code Set Bundle DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-codesetbundledmo-dmo.md) `Id` field.
- **ObservedUnitOfMeasureId** has a FOREIGNKEY relationship with the [Unit of Measure DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-unitofmeasuredmo-dmo.md) `Id` field.
- **ComponentTypeCodeId** has a FOREIGNKEY relationship with the [Code Set Bundle DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-codesetbundledmo-dmo.md) `Id` field.
- **CareObservationId** has a FOREIGNKEY relationship with the [Care Observation DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-careobservationdmo-dmo.md) `Id` field.
- **BaselineUnitId** has a FOREIGNKEY relationship with the [Unit of Measure DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-unitofmeasuredmo-dmo.md) `Id` field.


## Fields

- [BaselineUnitId](#baselineunitid)
- [BaselineValueText](#baselinevaluetext)
- [CareObservationId](#careobservationid)
- [CareObservationInterpretationCode](#careobservationinterpretationcode)
- [CareObservationItemValueType](#careobservationitemvaluetype)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [ComponentTypeCodeId](#componenttypecodeid)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [IsObserved](#isobserved)
- [KQ_BaselineUnitId](#kq_baselineunitid)
- [KQ_CareObservationId](#kq_careobservationid)
- [KQ_ComponentTypeCodeId](#kq_componenttypecodeid)
- [KQ_Id](#kq_id)
- [KQ_ObservedUnitOfMeasureId](#kq_observedunitofmeasureid)
- [KQ_ObservedValueCodeId](#kq_observedvaluecodeid)
- [KQ_ObservedValueUnit](#kq_observedvalueunit)
- [LowerBaselineValueNumber](#lowerbaselinevaluenumber)
- [MissingDataReasonText](#missingdatareasontext)
- [Name](#name)
- [NumericValueNumber](#numericvaluenumber)
- [ObservationEndDateTime](#observationenddatetime)
- [ObservationItemType](#observationitemtype)
- [ObservationStartDateTime](#observationstartdatetime)
- [ObservedUnitOfMeasureId](#observedunitofmeasureid)
- [ObservedValueCodeId](#observedvaluecodeid)
- [ObservedValueDenominatorNumber](#observedvaluedenominatornumber)
- [ObservedValueNumeratorNumber](#observedvaluenumeratornumber)
- [ObservedValueText](#observedvaluetext)
- [ObservedValueUnit](#observedvalueunit)
- [UpperBaselineValueNumber](#upperbaselinevaluenumber)
- [ValueInterpretation](#valueinterpretation)

### BaselineUnitId

- **Field API Name:** `ssot__BaselineUnitId__c`
- **Data Type:** TEXT
- **Description:** The baseline value's unit.

### BaselineValueText

- **Field API Name:** `ssot__BaselineValueText__c`
- **Data Type:** TEXT
- **Description:** Text description of the baseline value.

### CareObservationId

- **Field API Name:** `ssot__CareObservationId__c`
- **Data Type:** TEXT
- **Description:** Measurements and simple assertions made about a patient, device or other subject. Example: Glucose levels in blood.

### CareObservationInterpretationCode

- **Field API Name:** `ssot__CareObservationInterpretationCode__c`
- **Data Type:** TEXT
- **Description:** How to interpret a Care Observation Item, based on HL7 observation-interpretation. Example: Afor 'Abnormal'., B for 'Better'.

### CareObservationItemValueType

- **Field API Name:** `ssot__CareObservationItemValueType__c`
- **Data Type:** TEXT
- **Description:** The datatype of the Care Observation Item Value, for example Range, Ratio, Integer.

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### ComponentTypeCodeId

- **Field API Name:** `ssot__ComponentTypeCodeId__c`
- **Data Type:** TEXT
- **Description:** The system-generated code that represents the component type.Example, The LOINC code for niacin in blood.

### DataSourceId

- **Field API Name:** `ssot__DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `ssot__DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this CareObservationItem record. Maximum size is 36 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### IsObserved

- **Field API Name:** `ssot__IsObserved__c`
- **Data Type:** BOOLEAN
- **Description:** True if the described condition is observed.

### KQ_BaselineUnitId

- **Field API Name:** `KQ_BaselineUnitId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for BaselineUnitId

### KQ_CareObservationId

- **Field API Name:** `KQ_CareObservationId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for CareObservationId

### KQ_ComponentTypeCodeId

- **Field API Name:** `KQ_ComponentTypeCodeId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ComponentTypeCodeId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_ObservedUnitOfMeasureId

- **Field API Name:** `KQ_ObservedUnitOfMeasureId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ObservedUnitOfMeasureId

### KQ_ObservedValueCodeId

- **Field API Name:** `KQ_ObservedValueCodeId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ObservedValueCodeId

### KQ_ObservedValueUnit

- **Field API Name:** `KQ_ObservedValueUnit__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ObservedValueUnit

### LowerBaselineValueNumber

- **Field API Name:** `ssot__LowerBaselineValueNumber__c`
- **Data Type:** DOUBLE
- **Description:** Numeric description of the low end of the baseline value range.

### MissingDataReasonText

- **Field API Name:** `ssot__MissingDataReasonText__c`
- **Data Type:** TEXT
- **Description:** Why the component result is missing.

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** The name of the Care Observation Item.

### NumericValueNumber

- **Field API Name:** `ssot__NumericValueNumber__c`
- **Data Type:** DOUBLE
- **Description:** A numeric value of the observed condition.

### ObservationEndDateTime

- **Field API Name:** `ssot__ObservationEndDateTime__c`
- **Data Type:** DATETIME
- **Description:** End of a clinically relevant time/time-period for observation.

### ObservationItemType

- **Field API Name:** `ssot__ObservationItemType__c`
- **Data Type:** TEXT
- **Description:** Type of Care Observation Item, based on HL7 observation-codes. Example: 10220-2 for 'Surgical operation note prep time duration'.

### ObservationStartDateTime

- **Field API Name:** `ssot__ObservationStartDateTime__c`
- **Data Type:** DATETIME
- **Description:** Beginning of a clinically relevant time/time-period for observation.

### ObservedUnitOfMeasureId

- **Field API Name:** `ssot__ObservedUnitOfMeasureId__c`
- **Data Type:** TEXT
- **Description:** A definite magnitude of a quantity, defined and adopted by convention or by law, that's  used as a standard for measurement of the same kind of quantity. For example kilograms as a unit of measure of type 'weight'.

### ObservedValueCodeId

- **Field API Name:** `ssot__ObservedValueCodeId__c`
- **Data Type:** TEXT
- **Description:** This is a One to One (1:1) relationship field. CareObservationItems is the relationship name and Code Set Bundle is the referenced object. Maximum size is 36 characters.

### ObservedValueDenominatorNumber

- **Field API Name:** `ssot__ObservedValueDenominatorNumber__c`
- **Data Type:** DOUBLE
- **Description:** Denotes Denominator Value.

### ObservedValueNumeratorNumber

- **Field API Name:** `ssot__ObservedValueNumeratorNumber__c`
- **Data Type:** DOUBLE
- **Description:** Denotes Numerator Value.

### ObservedValueText

- **Field API Name:** `ssot__ObservedValueText__c`
- **Data Type:** TEXT
- **Description:** Text description of the care observation item.

### ObservedValueUnit

- **Field API Name:** `ssot__ObservedValueUnit__c`
- **Data Type:** TEXT
- **Description:** The unit of the observed value. This field is used for quantity, range, and ratio type of observed values.

### UpperBaselineValueNumber

- **Field API Name:** `ssot__UpperBaselineValueNumber__c`
- **Data Type:** DOUBLE
- **Description:** Numeric description of the high end of the baseline value range.

### ValueInterpretation

- **Field API Name:** `ssot__ValueInterpretation__c`
- **Data Type:** TEXT
- **Description:** The interpretation of values observed.
