---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f3f92c11ccb76ec0c3d679d9fd91b65a4722d01ed5e882478f9620bdfea42183
title: EhrCarePlanActivity__c
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/sforce-api-objects-ehrcareplanactivity__c.md
canonical_url: https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-objects-ehrcareplanactivity__c.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 217d4e136644bd8484b295a771c912af5b04ffcdf5381951057c231cbcbccae6
products:
  - Health
---

# EhrCarePlanActivity__c

Represents a planned action to occur as part of a care plan. Examples include a medication to be used, lab tests to perform, and education.

## Supported Calls

create(), delete(), describeLayout(), describeSObjects(), getDeleted(), getUpdated(), query(), retrieve(), search(), undelete(), update(), upsert()

## Fields

### ActionsResulting__c

-   **Type**: textarea
-   **Properties**: Create, Nillable, Update
-   **Description**: Resources that describe follow-on actions resulting from the care plan, such as drug prescriptions, encounter records, and appointments.

### ActivityPeriod__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The period when the described activity is to occur.

### ActivitySchedule__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: When the described activity is scheduled to occur.

### CarePlan__c

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort,
-   **Description**: How one or more practitioners intend to deliver care for a particular patient for a period of time, possibly limited to care for a specific condition or set of conditions.

### Category__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: A high-level categorization of the type of activity in a care plan.

### Code__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The system-defined code that represents a detailed description of the type of planned activity. Examples of activity types include what lab test, what procedure, and what kind of encounter.

### CodeLabel__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The human-readable label that represents a detailed description of the type of planned activity. Examples of activity types include what lab test, what procedure, and what kind of encounter.

### CodeSystem__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The system that defines a detailed description of the type of planned activity. Examples of activity types include what lab test, what procedure, and what kind of encounter.

### DailyAmount__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The quantity expected to be consumed in a given day.

### Details__c

-   **Type**: textarea
-   **Properties**: Create, Nillable, Update
-   **Description**: A summary of a planned activity suitable for a general care plan system that doesn’t know about specific resources such as procedure.

### IsProhibited__c

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Whether the described activity must not be engaged in when following the plan (`true`) or can be engaged in when following the plan (`false`). The default checkbox value is unselected.

### IsRestricted__c

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Indicates whether or not this field has restricted visibility based on sharing rules.

### IsVisibleOnPatientCard__c

-   **Type**: boolean
-   **Properties**: Defaulted on create, Filter, Group
-   **Description**: Indicates whether or not this field appears on the patient card.

### LastActivityDate

-   **Type**: date
-   **Properties**: Filter, Group, Nillable, Sort
-   **Description**: Whichever of the following is the most recent:

    -   Due date of the most recent event logged against the record.
    -   Due date of the most recently closed task associated with the record.

### LastReferencedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The time stamp that indicates when the current user last viewed a related record.

### LastViewedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp for when the current user last viewed this record. If this value is null, it's possible that this record was referenced (LastReferencedDate) and not viewed.

### LocationId__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, idLookup, Nillable, Sort, Update
-   **Description**: An external identifier for the facility where the activity will occur. Examples of locations include home, hospital, and specific clinic.

### LocationLine1__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The first line in the address of the facility where the activity will occur.

### LocationLine2__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The second line in the address of the facility where the activity will occur.

### LocationName__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The name of the facility where the activity will occur. Examples of locations include home, hospital, and specific clinic.

### LocationPostalCode__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The postal code in the address of the facility where the activity will occur.

### LocationStartDate__c

-   **Type**: dateTime
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The first date when a location is valid as the facility where the activity will occur.

### LocationState__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The state in the address of the facility where the activity will occur.

### LocationTelecom__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: A contact detail for the facility where the activity will occur.

### LocationText__c

-   **Type**: textarea
-   **Properties**: Create, Nillable, Update
-   **Description**: The complete address of the facility where the activity will occur.

### LocationType__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The type of location where the activity will occur.

### LocationUse__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Details such as home or office related to the facility where the activity will occur.

### Name

-   **Type**: string
-   **Properties**: Autonumber, Defaulted on create , Filter, idLookup, Sort
-   **Description**: The EHR care plan activity ID. Limit: 255 characters.

### Notes__c

-   **Type**: textarea
-   **Properties**: Create, Nillable, Update
-   **Description**: Notes about the execution of the activity.

### ProductMedication255__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The drug to be consumed or supplied in the activity. Limit: 255 characters.

### ProductMedication__c

-   **Type**: textarea
-   **Properties**: Create, Nillable, Update
-   **Description**: The long text description of the drug to be consumed or supplied in the activity.

### ProductSubstance255__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: A homogeneous material with a definite composition. Limit: 255 characters.

### ProductSubstance__c

-   **Type**: textarea
-   **Properties**: Create, Nillable, Update
-   **Description**: The long text description of a homogeneous material with a definite composition.

### Quantity__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The quantity expected to be supplied, administered, or consumed.

### RelatedCarePlanGoal1__c

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: A related intended objective of carrying out the care plan. Lookup to EhrCarePlanGoal__c.

### RelatedCarePlanGoal2__c

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: A related intended objective of carrying out the care plan. Lookup to EhrCarePlanGoal__c.

### RelatedCarePlanGoal3__c

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: A related intended objective of carrying out the care plan. Lookup to EhrCarePlanGoal__c.

### RelatedCarePlanGoal4__c

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: A related intended objective of carrying out the care plan. Lookup to EhrCarePlanGoal__c.

### RelatedCarePlanGoal5__c

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: A related intended objective of carrying out the care plan. Lookup to EhrCarePlanGoal__c.

### RelatedEncounter__c

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: A related interaction between a patient and one or more healthcare providers for the purpose of providing the patient with healthcare services or assessing a patient’s health status. Lookup to EhrEncounter__c.

### RelatedMedicationPrescription__c

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: A related order for supply of a medication and the instructions for administration of the medicine to a patient. Lookup to EhrMedicationPrescription__c.

### SourceSystem__c

-   **Type**: string
-   **Properties**: Create, Defaulted on create, Filter, Group, Nillable, Sort, Update
-   **Description**: A name that identifies the system that created the record and owns update rights to it.

### SourceSystemModified__c

-   **Type**: dateTime
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The most recent date when the integration system wrote the record from the source record.

### Status__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: An indicator of the progress being made by the specific activity.

### TypeCode__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The system-defined code that represents the type of activity in a care plan.

### TypeLabel__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The human-readable label that represents the type of activity in a care plan.

### TypeSystem__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The system that defines the type of activity in a care plan.

