---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3725e287a7a9e109516876ab1d1765ba85229551e6a40974830647ede651487d
title: Care Plan Activity DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-careplanactivitydmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-careplanactivitydmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: de3fa0d92f8959da9619e9e9ba3fa56940823eabadccf362f2708fc9831dcbe4
products:
  - Data 360
---
# Care Plan Activity DMO

Represents an activity carried out as part of a care plan, such as administering medication or completing a scheduled task.

## Object Properties

**Object API Name:** `ssot__CarePlanActivity__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **CarePlanId** has a FOREIGNKEY relationship with the [Care Plan DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-careplandmo-dmo.md) `Id` field.
- **AdministeredProductId** has a FOREIGNKEY relationship with the [Medication DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-medicationdmo-dmo.md) `Id` field.
- **ActivityLocationId** has a FOREIGNKEY relationship with the [Location DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-locationdmo-dmo.md) `Id` field.
- **ActivityLocationId** has a FOREIGNKEY relationship with the [Healthcare Facility DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-healthcarefacilitydmo-dmo.md) `Id` field.
- **ActivityReferenceRecordId** has a FOREIGNKEY relationship with the [Patient Medication Request DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-patientmedicationrequestdmo-dmo.md) `Id` field.
- **ActivityReferenceRecordId** has a FOREIGNKEY relationship with the [Clinical Service Request DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-clinicalservicerequestdmo-dmo.md) `Id` field.
- **ActivityTimingId** has a FOREIGNKEY relationship with the [Activity Timing DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-activitytimingdmo-dmo.md) `Id` field.
- **ActivityReferenceRecordId** has a FOREIGNKEY relationship with the [Patient Medication Statement DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-patientmedicationstatementdmo-dmo.md) `Id` field.
- **AdministeredMedicationCodeId** has a FOREIGNKEY relationship with the [Code Set DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-codesetdmo-dmo.md) `Id` field.
- **AdministeredMedicationCodeId** has a FOREIGNKEY relationship with the [Code Set Bundle DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-codesetbundledmo-dmo.md) `Id` field.
- **StatusReasonCodeId** has a FOREIGNKEY relationship with the [Code Set Bundle DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-codesetbundledmo-dmo.md) `Id` field.
- **DailyDoseUnitofMeasureId** has a FOREIGNKEY relationship with the [Unit of Measure DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-unitofmeasuredmo-dmo.md) `Id` field.
- **SuppliedMedicationQuantityUOMId** has a FOREIGNKEY relationship with the [Unit of Measure DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-unitofmeasuredmo-dmo.md) `Id` field.
- **StatusReasonCodeId** has a FOREIGNKEY relationship with the [Code Set DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-codesetdmo-dmo.md) `Id` field.
- **ActivityCodeId** has a FOREIGNKEY relationship with the [Code Set DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-codesetdmo-dmo.md) `Id` field.
- **ActivityCodeId** has a FOREIGNKEY relationship with the [Code Set Bundle DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-codesetbundledmo-dmo.md) `Id` field.
- **TaskId** has a FOREIGNKEY relationship with the [Task DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-taskdmo-dmo.md) `Id` field.


## Fields

- [ActivityCodeId](#activitycodeid)
- [ActivityCodeObject](#activitycodeobject)
- [ActivityLocationId](#activitylocationid)
- [ActivityLocationObject](#activitylocationobject)
- [ActivityReferenceRecordId](#activityreferencerecordid)
- [ActivityReferenceRecordObject](#activityreferencerecordobject)
- [ActivityTimingId](#activitytimingid)
- [ActivityType](#activitytype)
- [AdministeredMedicationCodeId](#administeredmedicationcodeid)
- [AdministeredProductId](#administeredproductid)
- [CarePlanId](#careplanid)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DailyDoseQuantity](#dailydosequantity)
- [DailyDoseUnitofMeasureId](#dailydoseunitofmeasureid)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Description](#description)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [IsProhibitedActivity](#isprohibitedactivity)
- [KQ_ActivityCodeId](#kq_activitycodeid)
- [KQ_ActivityLocationId](#kq_activitylocationid)
- [KQ_ActivityReferenceRecordId](#kq_activityreferencerecordid)
- [KQ_ActivityTimingId](#kq_activitytimingid)
- [KQ_AdministeredMedicationCodeId](#kq_administeredmedicationcodeid)
- [KQ_AdministeredProductId](#kq_administeredproductid)
- [KQ_CarePlanId](#kq_careplanid)
- [KQ_DailyDoseUnitofMeasureId](#kq_dailydoseunitofmeasureid)
- [KQ_Id](#kq_id)
- [KQ_StatusReasonCodeId](#kq_statusreasoncodeid)
- [KQ_SuppliedMedicationQuantityUOMId](#kq_suppliedmedicationquantityuomid)
- [Name](#name)
- [ScheduleDescription](#scheduledescription)
- [ScheduledPeriodEndDateTime](#scheduledperiodenddatetime)
- [ScheduledPeriodStartDateTime](#scheduledperiodstartdatetime)
- [Status](#status)
- [StatusReasonCodeId](#statusreasoncodeid)
- [StatusReasonCodeObject](#statusreasoncodeobject)
- [SuppliedMedicationQuantity](#suppliedmedicationquantity)
- [SuppliedMedicationQuantityUOMId](#suppliedmedicationquantityuomid)
- [TaskId](#taskid)

### ActivityCodeId

- **Field API Name:** `ssot__ActivityCodeId__c`
- **Data Type:** TEXT
- **Description:** The system-defined code that represents an standardized activity in a care plan.

### ActivityCodeObject

- **Field API Name:** `ssot__ActivityCodeObject__c`
- **Data Type:** TEXT
- **Description:** The object name of the Activity Code field record.

### ActivityLocationId

- **Field API Name:** `ssot__ActivityLocationId__c`
- **Data Type:** TEXT
- **Description:** The location where the activity was performed. This can be a healthcare facility, or even the patient or member's home.

### ActivityLocationObject

- **Field API Name:** `ssot__ActivityLocationObject__c`
- **Data Type:** TEXT
- **Description:** The object name of the Activity Location field record.

### ActivityReferenceRecordId

- **Field API Name:** `ssot__ActivityReferenceRecordId__c`
- **Data Type:** TEXT
- **Description:** References a clinical record that represents the activity. For instance, a medication statement to represent an activity that administers medication as part of the care plan.

### ActivityReferenceRecordObject

- **Field API Name:** `ssot__ActivityReferenceRecordObject__c`
- **Data Type:** TEXT
- **Description:** The object name of the Activity Reference Record field record.

### ActivityTimingId

- **Field API Name:** `ssot__ActivityTimingId__c`
- **Data Type:** TEXT
- **Description:** Represent schedule following which the activity is meant to be performed.

### ActivityType

- **Field API Name:** `ssot__ActivityType__c`
- **Data Type:** TEXT
- **Description:** The type of the activity.

### AdministeredMedicationCodeId

- **Field API Name:** `ssot__AdministeredMedicationCodeId__c`
- **Data Type:** TEXT
- **Description:** The system-defined code that represents the product administered as part of the activity.

### AdministeredProductId

- **Field API Name:** `ssot__AdministeredProductId__c`
- **Data Type:** TEXT
- **Description:** The medication that's administered as part of the activity.

### CarePlanId

- **Field API Name:** `ssot__CarePlanId__c`
- **Data Type:** TEXT
- **Description:** The parent care plan record which is associated with acitivity.

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### DailyDoseQuantity

- **Field API Name:** `ssot__DailyDoseQuantity__c`
- **Data Type:** DOUBLE
- **Description:** The amount of medication administered daily as part of the activity.

### DailyDoseUnitofMeasureId

- **Field API Name:** `ssot__DailyDoseUnitofMeasureId__c`
- **Data Type:** TEXT
- **Description:** The unit for DailyDoseQuantity.

### DataSourceId

- **Field API Name:** `ssot__DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `ssot__DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### Description

- **Field API Name:** `ssot__Description__c`
- **Data Type:** TEXT
- **Description:** The description of the care plan activity.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this CarePlanActivity record. Maximum size is 15 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### IsProhibitedActivity

- **Field API Name:** `ssot__IsProhibitedActivity__c`
- **Data Type:** BOOLEAN
- **Description:** Whether the recorded activity is a prohibited activity. For instance, creating a CarePlanActivity record for Smoking and setting the ProhibitedActivity field to true to indicate that smoking is prohibited in the care plan.

### KQ_ActivityCodeId

- **Field API Name:** `KQ_ActivityCodeId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ActivityCodeId

### KQ_ActivityLocationId

- **Field API Name:** `KQ_ActivityLocationId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ActivityLocationId

### KQ_ActivityReferenceRecordId

- **Field API Name:** `KQ_ActivityReferenceRecordId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ActivityReferenceRecordId

### KQ_ActivityTimingId

- **Field API Name:** `KQ_ActivityTimingId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ActivityTimingId

### KQ_AdministeredMedicationCodeId

- **Field API Name:** `KQ_AdministeredMedicationCodeId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for AdministeredMedicationCodeId

### KQ_AdministeredProductId

- **Field API Name:** `KQ_AdministeredProductId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for AdministeredProductId

### KQ_CarePlanId

- **Field API Name:** `KQ_CarePlanId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for CarePlanId

### KQ_DailyDoseUnitofMeasureId

- **Field API Name:** `KQ_DailyDoseUnitofMeasureId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for DailyDoseUnitofMeasureId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_StatusReasonCodeId

- **Field API Name:** `KQ_StatusReasonCodeId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for StatusReasonCodeId

### KQ_SuppliedMedicationQuantityUOMId

- **Field API Name:** `KQ_SuppliedMedicationQuantityUOMId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for SuppliedMedicationQuantityUOMId

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** Name of the care plan activity record.

### ScheduleDescription

- **Field API Name:** `ssot__ScheduleDescription__c`
- **Data Type:** TEXT
- **Description:** The schedule for the activity represent as plain text.

### ScheduledPeriodEndDateTime

- **Field API Name:** `ssot__ScheduledPeriodEndDateTime__c`
- **Data Type:** DATETIME
- **Description:** The scheduled date and time when the activity ends.

### ScheduledPeriodStartDateTime

- **Field API Name:** `ssot__ScheduledPeriodStartDateTime__c`
- **Data Type:** DATETIME
- **Description:** The scheduled date and time when the activity begins.

### Status

- **Field API Name:** `ssot__Status__c`
- **Data Type:** TEXT
- **Description:** Represents what progress is being made for the specific activity.

### StatusReasonCodeId

- **Field API Name:** `ssot__StatusReasonCodeId__c`
- **Data Type:** TEXT
- **Description:** The system-defined code that represents the reason for the activity's status.

### StatusReasonCodeObject

- **Field API Name:** `ssot__StatusReasonCodeObject__c`
- **Data Type:** TEXT
- **Description:** The object name of the Status Reason Code field record.

### SuppliedMedicationQuantity

- **Field API Name:** `ssot__SuppliedMedicationQuantity__c`
- **Data Type:** DOUBLE
- **Description:** The total quantity of medication that's  meant to be administered as part of the activity during the course of its full period.

### SuppliedMedicationQuantityUOMId

- **Field API Name:** `ssot__SuppliedMedicationQuantityUOMId__c`
- **Data Type:** TEXT
- **Description:** The unit for SuppliedQuantityUnitId.

### TaskId

- **Field API Name:** `ssot__TaskId__c`
- **Data Type:** TEXT
- **Description:** References a task record that represents the activity.
