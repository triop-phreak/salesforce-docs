---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 91ec4a45701d09abd8f77af8d1b3156c1fd1202a2191e2ab2985644e7f38e591
title: ProgramPatientSummary__c
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/sforce-api-objects-programpatientsummary__c.md
canonical_url: https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-objects-programpatientsummary__c.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9aeac7cd43fef08ba254f25257f57d2683e385e438dfa3c1362572ed8b296ffb
products:
  - Health
---

# ProgramPatientSummary__c

Represents a record that contains calculated values for the relevant program that the patient is enrolled in.

## Supported Calls

create(), delete(), describeLayout(), getDeleted(), getUpdated(), query(), retrieve(), search(), undelete(), update(), upsert()

## Fields

### Account__c

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: The person account that represents the patient in Lightning Platform.

### Age__c

-   **Type**: double
-   **Properties**: Create, Filter, Sort, Update
-   **Description**: The patient’s age in years as of December 31 for the year being calculated.

### AgeBand__c

-   **Type**: string
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The age group in which the patient belongs. For example, 35–44, 55–59, and so on.

### Conditions__c

-   **Type**: textarea
-   **Properties**: Create, Nillable, Update
-   **Description**: A list of Hierarchical Condition Category (HCC) codes associated with the patient.

### DisabilityStatus__c

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Indicates whether the patient is considered disabled according to the Centers for Medicare and Medicaid Services (CMS) guidelines.

### EffectiveDate__c

-   **Type**: date
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The date when the risk score was calculated.

### EnrollmentType__c

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: Indicates the Medicare enrollment type for the patient.

### Gender__c

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: The patient’s gender. Picklist values: Decline to Specify, Female, and Male.

### HCCCodes__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: HCC codes that apply to the patient for the year.

### Institution__c

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Indicates whether the patient is in an institution.

### LowIncome__c

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Indicates whether the patient falls within low-income guidelines.

### Month__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The month that the time spent applies.

### MostRecent__c

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Indicates whether this record contains the most recent calculation for the measurement period.

### NewPatient__c

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Indicates whether the person is a new Medicare patient or a continued enrollee.

### NumberOfConditions__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, NillableSort, Update
-   **Description**: The number of HCC codes associated with the patient.

### ProgramPatientAffiliation__c

-   **Type**: reference
-   **Properties**: Create, Filter, Group, NillableSort, Update
-   **Description**: Lookup to the ProgramPatientAffiliation object.

### RiskScore__c

-   **Type**: double
-   **Properties**: Create, Filter, NillableSort, Update
-   **Description**: The patient’s calculated HCC risk score.

### Stage__c

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: The stage of the Medicare Chronic Care Management (CCM) program that the patient is in. Picklist values: Declined, In Process, In Program, and Potential.

### TimeSpent__c

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The total time spent with the patient on qualifying activities during the measurement period.

### Unique__c

-   **Type**: string
-   **Properties**: Filter, Nillable, Sort
-   **Description**: A key used for time calculations.

### Year__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The year that the risk score applies to.

## Usage

Use this object to store calculated information for a patient’s program.

