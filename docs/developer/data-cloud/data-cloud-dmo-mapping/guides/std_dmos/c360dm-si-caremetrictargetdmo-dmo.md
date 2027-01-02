---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9e25d30c50ef98a1503fe3760937524dd15d960de1d99e974ec3d0e0a97629f3
title: Care Metric Target DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-caremetrictargetdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-caremetrictargetdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c93918d5af558a0754caacdb792792a7395fde745e378bd65524ca8d7700b66f
products:
  - Data 360
---
# Care Metric Target DMO

## Object Properties

**Object API Name:** `ssot__CareMetricTarget__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **DueDurationUnitofMeasureId** has a FOREIGNKEY relationship with the [Unit of Measure DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-unitofmeasuredmo-dmo.md) `Id` field.
- **CareMetricUnitOfMeasureId** has a FOREIGNKEY relationship with the [Unit of Measure DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-unitofmeasuredmo-dmo.md) `Id` field.
- **Patient** has a FOREIGNKEY relationship with the [Account DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountdmo-dmo.md) `Id` field.
- **MetricCodeSetId** has a FOREIGNKEY relationship with the [Code Set DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-codesetdmo-dmo.md) `Id` field.
- **MeasureCodeId** has a FOREIGNKEY relationship with the [Code Set DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-codesetdmo-dmo.md) `Id` field.
- **MeasureCodeId** has a FOREIGNKEY relationship with the [Code Set Bundle DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-codesetbundledmo-dmo.md) `Id` field.


## Fields

- [CareMetricUnitOfMeasureId](#caremetricunitofmeasureid)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [DueDurationNumber](#duedurationnumber)
- [DueDurationUnitofMeasureId](#duedurationunitofmeasureid)
- [EndDate](#enddate)
- [GoalAssignmentId](#goalassignmentid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [IsOutcomePositive](#isoutcomepositive)
- [KQ_CareMetricUnitOfMeasureId](#kq_caremetricunitofmeasureid)
- [KQ_DueDurationUnitofMeasureId](#kq_duedurationunitofmeasureid)
- [KQ_Id](#kq_id)
- [KQ_MeasureCodeId](#kq_measurecodeid)
- [KQ_MetricCodeSetId](#kq_metriccodesetid)
- [KQ_Patient](#kq_patient)
- [LowerLimitNumber](#lowerlimitnumber)
- [MeasureCodeId](#measurecodeid)
- [MeasureCodeObject](#measurecodeobject)
- [MetricCodeSetId](#metriccodesetid)
- [MetricType](#metrictype)
- [Name](#name)
- [NumericValue](#numericvalue)
- [Patient](#patient)
- [RatioDenominatorNumber](#ratiodenominatornumber)
- [RatioNumeratorNumber](#rationumeratornumber)
- [StartDate](#startdate)
- [UpperLimitNumber](#upperlimitnumber)
- [ValueDescription](#valuedescription)

### CareMetricUnitOfMeasureId

- **Field API Name:** `ssot__CareMetricUnitOfMeasureId__c`
- **Data Type:** TEXT
- **Description:** The ID of the unit of measure for the care metric target.

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### DataSourceId

- **Field API Name:** `ssot__DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `ssot__DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DueDurationNumber

- **Field API Name:** `ssot__DueDurationNumber__c`
- **Data Type:** DOUBLE
- **Description:** The allocated length of time for completion of the care metric target.

### DueDurationUnitofMeasureId

- **Field API Name:** `ssot__DueDurationUnitofMeasureId__c`
- **Data Type:** TEXT
- **Description:** This is a One to One (1:1) relationship field. CareMetricTargets is the relationship name and Unit of Measure is the referenced object. Maximum size is 15 characters.

### EndDate

- **Field API Name:** `ssot__EndDate__c`
- **Data Type:** DATEONLY
- **Description:** The date when the care metric target value ceases to take effect.

### GoalAssignmentId

- **Field API Name:** `ssot__GoalAssignmentId__c`
- **Data Type:** TEXT
- **Description:** This is a One to One (1:1) relationship field. CareMetricTargets is the relationship name and Goal Assignment is the referenced object. Maximum size is 15 characters.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this CareMetricTarget record. Maximum size is 36 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### IsOutcomePositive

- **Field API Name:** `ssot__IsOutcomePositive__c`
- **Data Type:** BOOLEAN
- **Description:** Indicates the expected boolean value. The default value is false.

### KQ_CareMetricUnitOfMeasureId

- **Field API Name:** `KQ_CareMetricUnitOfMeasureId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for CareMetricUnitOfMeasureId

### KQ_DueDurationUnitofMeasureId

- **Field API Name:** `KQ_DueDurationUnitofMeasureId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for DueDurationUnitofMeasureId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_MeasureCodeId

- **Field API Name:** `KQ_MeasureCodeId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for MeasureCodeId

### KQ_MetricCodeSetId

- **Field API Name:** `KQ_MetricCodeSetId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for MetricCodeSetId

### KQ_Patient

- **Field API Name:** `KQ_Patient__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Patient

### LowerLimitNumber

- **Field API Name:** `ssot__LowerLimitNumber__c`
- **Data Type:** DOUBLE
- **Description:** The lower limit for the care metric target range. Used when Type is set to RANGE.

### MeasureCodeId

- **Field API Name:** `ssot__MeasureCodeId__c`
- **Data Type:** TEXT
- **Description:** The unique identifier for the related CareMetricTargets record. Maximum size is 15 characters.

### MeasureCodeObject

- **Field API Name:** `ssot__MeasureCodeObject__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the measure code object.

### MetricCodeSetId

- **Field API Name:** `ssot__MetricCodeSetId__c`
- **Data Type:** TEXT
- **Description:** The CodeSet ID related to the care metric target.

### MetricType

- **Field API Name:** `ssot__MetricType__c`
- **Data Type:** TEXT
- **Description:** The care metric value type.

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** Stores expected values for care metrics at org level and patient level.

### NumericValue

- **Field API Name:** `ssot__NumericValue__c`
- **Data Type:** DOUBLE
- **Description:** The numeric value of the care metric target (6 decimal places). Used when Type is set to MIN, MAX, or EXACT.

### Patient

- **Field API Name:** `ssot__Patient__c`
- **Data Type:** TEXT
- **Description:** The account ID of the patient for whom the care metric target is applicable.

### RatioDenominatorNumber

- **Field API Name:** `ssot__RatioDenominatorNumber__c`
- **Data Type:** DOUBLE
- **Description:** Numeric value representing the ratio denominator number. Do not include currency symbols or commas.

### RatioNumeratorNumber

- **Field API Name:** `ssot__RatioNumeratorNumber__c`
- **Data Type:** DOUBLE
- **Description:** Numeric value representing the ratio numerator number. Do not include currency symbols or commas.

### StartDate

- **Field API Name:** `ssot__StartDate__c`
- **Data Type:** DATEONLY
- **Description:** The date when the care metric target value takes effect.

### UpperLimitNumber

- **Field API Name:** `ssot__UpperLimitNumber__c`
- **Data Type:** DOUBLE
- **Description:** The upper limit for the care metric target range. Used when Type is set to RANGE.

### ValueDescription

- **Field API Name:** `ssot__ValueDescription__c`
- **Data Type:** TEXT
- **Description:** A sequence of Unicode characters.
