---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f22273ed634b1809354266c02e5e1e5849ee69ebe1e391b5ef6317b36673e69a
title: Patient Medication Dosage DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-patientmedicationdosagedmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-patientmedicationdosagedmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0bd1404566f32dbb591b9399989cb2412e873c34735ce9cdbd2a3aa2537f4ea6
products:
  - Data 360
---
# Patient Medication Dosage DMO

## Object Properties

**Object API Name:** `ssot__PatientMedicationDosage__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **MedicationAdministrationMethodCodeId** has a FOREIGNKEY relationship with the [Code Set Bundle DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-codesetbundledmo-dmo.md) `Id` field.
- **DoseQuantityUnitOfMeasure** has a FOREIGNKEY relationship with the [Unit of Measure DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-unitofmeasuredmo-dmo.md) `Id` field.
- **DosePrerequisiteId** has a FOREIGNKEY relationship with the [Code Set Bundle DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-codesetbundledmo-dmo.md) `Id` field.
- **DosageUnitId** has a FOREIGNKEY relationship with the [Unit of Measure DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-unitofmeasuredmo-dmo.md) `Id` field.
- **Site** has a FOREIGNKEY relationship with the [Code Set Bundle DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-codesetbundledmo-dmo.md) `Id` field.
- **Route** has a FOREIGNKEY relationship with the [Code Set Bundle DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-codesetbundledmo-dmo.md) `Id` field.
- **PatientId** has a FOREIGNKEY relationship with the [Patient DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-patientdmo-dmo.md) `Id` field.
- **ParentReferenceRecordId** has a FOREIGNKEY relationship with the [Patient Medication Statement DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-patientmedicationstatementdmo-dmo.md) `Id` field.
- **ParentReferenceRecordId** has a FOREIGNKEY relationship with the [Patient Medication Request DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-patientmedicationrequestdmo-dmo.md) `Id` field.
- **ParentReferenceRecordId** has a FOREIGNKEY relationship with the [Patient Medication Dispense DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-patientmedicationdispensedmo-dmo.md) `Id` field.
- **DosageTimingId** has a FOREIGNKEY relationship with the [Activity Timing DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-activitytimingdmo-dmo.md) `Id` field.
- **DosageRateUnitId** has a FOREIGNKEY relationship with the [Unit of Measure DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-unitofmeasuredmo-dmo.md) `Id` field.
- **DosageQuantityUOMId** has a FOREIGNKEY relationship with the [Unit of Measure DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-unitofmeasuredmo-dmo.md) `Id` field.
- **DosageNumeratorUnitId** has a FOREIGNKEY relationship with the [Unit of Measure DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-unitofmeasuredmo-dmo.md) `Id` field.
- **DosageDenominatorUnitId** has a FOREIGNKEY relationship with the [Unit of Measure DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-unitofmeasuredmo-dmo.md) `Id` field.
- **AccountId** has a FOREIGNKEY relationship with the [Account DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountdmo-dmo.md) `Id` field.


## Fields

- [AccountId](#accountid)
- [AdditionalInstructionText](#additionalinstructiontext)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [CommentText](#commenttext)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [DosageDefinitionText](#dosagedefinitiontext)
- [DosageDefinitionType](#dosagedefinitiontype)
- [DosageDenominatorNumber](#dosagedenominatornumber)
- [DosageDenominatorUnitId](#dosagedenominatorunitid)
- [DosageNumeratorNumber](#dosagenumeratornumber)
- [DosageNumeratorUnitId](#dosagenumeratorunitid)
- [DosageQuantity](#dosagequantity)
- [DosageQuantityDenominatorNumber](#dosagequantitydenominatornumber)
- [DosageQuantityNumeratorNumber](#dosagequantitynumeratornumber)
- [DosageQuantityType](#dosagequantitytype)
- [DosageQuantityUOMId](#dosagequantityuomid)
- [DosageRateDenominatorNumber](#dosageratedenominatornumber)
- [DosageRateNumeratorNumber](#dosageratenumeratornumber)
- [DosageRateType](#dosageratetype)
- [DosageRateUnitId](#dosagerateunitid)
- [DosageTimingId](#dosagetimingid)
- [DosageUnitId](#dosageunitid)
- [DosePrerequisiteId](#doseprerequisiteid)
- [DoseQuantity](#dosequantity)
- [DoseQuantityUnitOfMeasure](#dosequantityunitofmeasure)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [IsAsNeeded](#isasneeded)
- [KQ_AccountId](#kq_accountid)
- [KQ_DosageDenominatorUnitId](#kq_dosagedenominatorunitid)
- [KQ_DosageNumeratorUnitId](#kq_dosagenumeratorunitid)
- [KQ_DosageQuantityUOMId](#kq_dosagequantityuomid)
- [KQ_DosageRateUnitId](#kq_dosagerateunitid)
- [KQ_DosageTimingId](#kq_dosagetimingid)
- [KQ_DosageUnitId](#kq_dosageunitid)
- [KQ_DosePrerequisiteId](#kq_doseprerequisiteid)
- [KQ_DoseQuantityUnitOfMeasure](#kq_dosequantityunitofmeasure)
- [KQ_Id](#kq_id)
- [KQ_MedicationAdministrationMethodCodeId](#kq_medicationadministrationmethodcodeid)
- [KQ_ParentReferenceRecordId](#kq_parentreferencerecordid)
- [KQ_PatientId](#kq_patientid)
- [KQ_Route](#kq_route)
- [KQ_Site](#kq_site)
- [MedicationAdministrationMethodCodeId](#medicationadministrationmethodcodeid)
- [Name](#name)
- [ParentReferenceRecordId](#parentreferencerecordid)
- [ParentReferenceRecordObject](#parentreferencerecordobject)
- [PatientId](#patientid)
- [PatientInstructionText](#patientinstructiontext)
- [Route](#route)
- [SequenceNumber](#sequencenumber)
- [Site](#site)

### AccountId

- **Field API Name:** `ssot__AccountId__c`
- **Data Type:** TEXT
- **Description:** a person receiving or registered to receive medical treatment.

### AdditionalInstructionText

- **Field API Name:** `ssot__AdditionalInstructionText__c`
- **Data Type:** TEXT
- **Description:** Additional instructions given to the patient about the medication dosage.

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### CommentText

- **Field API Name:** `ssot__CommentText__c`
- **Data Type:** TEXT
- **Description:** Clinician's comments about the patient medication dosage.

### DataSourceId

- **Field API Name:** `ssot__DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `ssot__DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DosageDefinitionText

- **Field API Name:** `ssot__DosageDefinitionText__c`
- **Data Type:** TEXT
- **Description:** A textual explanation of the medication dosage.

### DosageDefinitionType

- **Field API Name:** `ssot__DosageDefinitionType__c`
- **Data Type:** TEXT
- **Description:** Specifies how the dosage was determined.

### DosageDenominatorNumber

- **Field API Name:** `ssot__DosageDenominatorNumber__c`
- **Data Type:** DOUBLE
- **Description:** A numeric value used in the denominator of a formula used to specify the dosage of a medication.

### DosageDenominatorUnitId

- **Field API Name:** `ssot__DosageDenominatorUnitId__c`
- **Data Type:** TEXT
- **Description:** The units of a drug that a patient can consume. For example, pill, millilitre, or ampule.

### DosageNumeratorNumber

- **Field API Name:** `ssot__DosageNumeratorNumber__c`
- **Data Type:** DOUBLE
- **Description:** A numeric value used in the numerator of a formula used to specify the dosage of a medication.

### DosageNumeratorUnitId

- **Field API Name:** `ssot__DosageNumeratorUnitId__c`
- **Data Type:** TEXT
- **Description:** The units of a drug that a patient can consume. For example, pill, millilitre, or ampule.

### DosageQuantity

- **Field API Name:** `ssot__DosageQuantity__c`
- **Data Type:** DOUBLE
- **Description:** A numeric quantity that specifies the dosage, for example 2 pills.

### DosageQuantityDenominatorNumber

- **Field API Name:** `ssot__DosageQuantityDenominatorNumber__c`
- **Data Type:** DOUBLE
- **Description:** A numeric value used in the denominator of a formula used to specify the dosage of a medication.

### DosageQuantityNumeratorNumber

- **Field API Name:** `ssot__DosageQuantityNumeratorNumber__c`
- **Data Type:** DOUBLE
- **Description:** A numeric value used in the numerator of a formula used to specify the dosage of a medication.

### DosageQuantityType

- **Field API Name:** `ssot__DosageQuantityType__c`
- **Data Type:** TEXT
- **Description:** The type of dosage quantity recorded in DosageQuantityNumerator and DosageQuantityDenominator.

### DosageQuantityUOMId

- **Field API Name:** `ssot__DosageQuantityUOMId__c`
- **Data Type:** TEXT
- **Description:** Quantities available to select from. For example, each, dozen, pair.

### DosageRateDenominatorNumber

- **Field API Name:** `ssot__DosageRateDenominatorNumber__c`
- **Data Type:** DOUBLE
- **Description:** A numeric value used in the denominator of a formula used to specify the rate of dosage of a medication.

### DosageRateNumeratorNumber

- **Field API Name:** `ssot__DosageRateNumeratorNumber__c`
- **Data Type:** DOUBLE
- **Description:** A numeric value used in the numerator of a formula used to specify the rate of dosage of a medication.

### DosageRateType

- **Field API Name:** `ssot__DosageRateType__c`
- **Data Type:** TEXT
- **Description:** The amount of drug administered per unit time, without regard to frequency of intermittent dosing.  For example 1/2 teaspoon every hour.

### DosageRateUnitId

- **Field API Name:** `ssot__DosageRateUnitId__c`
- **Data Type:** TEXT
- **Description:** Time duration. For example, minutes, hours, days between doses of the medication.

### DosageTimingId

- **Field API Name:** `ssot__DosageTimingId__c`
- **Data Type:** TEXT
- **Description:** Description of when doses must beconsumed, such as before bed.

### DosageUnitId

- **Field API Name:** `ssot__DosageUnitId__c`
- **Data Type:** TEXT
- **Description:** The units of a drug that a patient can consume. For example, pill, millilitre, or ampule.

### DosePrerequisiteId

- **Field API Name:** `ssot__DosePrerequisiteId__c`
- **Data Type:** TEXT
- **Description:** Conditions that must be met before the medication can be administered.

### DoseQuantity

- **Field API Name:** `ssot__DoseQuantity__c`
- **Data Type:** DOUBLE
- **Description:** Represent the actual value for measuring the amount of medication.

### DoseQuantityUnitOfMeasure

- **Field API Name:** `ssot__DoseQuantityUnitOfMeasure__c`
- **Data Type:** TEXT
- **Description:** Represent the unit which is used for measuring the amount of medication. For example, doses, rates.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this PatientMedicationDosage record. Maximum size is 36 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### IsAsNeeded

- **Field API Name:** `ssot__IsAsNeeded__c`
- **Data Type:** BOOLEAN
- **Description:** True if the medication dosage can be administered as needed.

### KQ_AccountId

- **Field API Name:** `KQ_AccountId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for AccountId

### KQ_DosageDenominatorUnitId

- **Field API Name:** `KQ_DosageDenominatorUnitId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for DosageDenominatorUnitId

### KQ_DosageNumeratorUnitId

- **Field API Name:** `KQ_DosageNumeratorUnitId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for DosageNumeratorUnitId

### KQ_DosageQuantityUOMId

- **Field API Name:** `KQ_DosageQuantityUOMId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for DosageQuantityUOMId

### KQ_DosageRateUnitId

- **Field API Name:** `KQ_DosageRateUnitId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for DosageRateUnitId

### KQ_DosageTimingId

- **Field API Name:** `KQ_DosageTimingId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for DosageTimingId

### KQ_DosageUnitId

- **Field API Name:** `KQ_DosageUnitId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for DosageUnitId

### KQ_DosePrerequisiteId

- **Field API Name:** `KQ_DosePrerequisiteId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for DosePrerequisiteId

### KQ_DoseQuantityUnitOfMeasure

- **Field API Name:** `KQ_DoseQuantityUnitOfMeasure__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for DoseQuantityUnitOfMeasure

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_MedicationAdministrationMethodCodeId

- **Field API Name:** `KQ_MedicationAdministrationMethodCodeId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for MedicationAdministrationMethodCodeId

### KQ_ParentReferenceRecordId

- **Field API Name:** `KQ_ParentReferenceRecordId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ParentReferenceRecordId

### KQ_PatientId

- **Field API Name:** `KQ_PatientId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for PatientId

### KQ_Route

- **Field API Name:** `KQ_Route__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Route

### KQ_Site

- **Field API Name:** `KQ_Site__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Site

### MedicationAdministrationMethodCodeId

- **Field API Name:** `ssot__MedicationAdministrationMethodCodeId__c`
- **Data Type:** TEXT
- **Description:** A route of administration in pharmacology and toxicology is the path by which a drug, fluid, poison, or other substance is taken into the body.

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** Name of the Patient Medication Dosage.

### ParentReferenceRecordId

- **Field API Name:** `ssot__ParentReferenceRecordId__c`
- **Data Type:** TEXT
- **Description:** A MedicationStatement may indicate that the patient may be taking the medication now or has taken the medication in the past or is taking the medication in the future. The source of this information can be the patient, significant other.

### ParentReferenceRecordObject

- **Field API Name:** `ssot__ParentReferenceRecordObject__c`
- **Data Type:** TEXT
- **Description:** The object name of the Parent Reference Record field.

### PatientId

- **Field API Name:** `ssot__PatientId__c`
- **Data Type:** TEXT
- **Description:** a person receiving or registered to receive medical treatment.

### PatientInstructionText

- **Field API Name:** `ssot__PatientInstructionText__c`
- **Data Type:** TEXT
- **Description:** Instructions given to the patient about the medication dosage.

### Route

- **Field API Name:** `ssot__Route__c`
- **Data Type:** TEXT
- **Description:** The system-defined code that represents the route of dosage adminisitration.

### SequenceNumber

- **Field API Name:** `ssot__SequenceNumber__c`
- **Data Type:** DOUBLE
- **Description:** The position of this medication in the sequence of medications prescribed to a patient.

### Site

- **Field API Name:** `ssot__Site__c`
- **Data Type:** TEXT
- **Description:** The system-defined code that represents the site of dosage adminisitration.
