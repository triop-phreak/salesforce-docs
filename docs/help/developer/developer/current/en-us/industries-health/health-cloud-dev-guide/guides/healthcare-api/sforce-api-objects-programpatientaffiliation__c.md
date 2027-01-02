---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 39af7bb8ec778d160a70558ac45f5daa8a841f8698d96e1b54aa760ad0dc1680
title: ProgramPatientAffiliation__c
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/sforce-api-objects-programpatientaffiliation__c.md
canonical_url: https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-objects-programpatientaffiliation__c.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3502ccbd854ff6b085d8181ea12fb780fbfc31c46a4241962237f85f5337c078
products:
  - Health
---

# ProgramPatientAffiliation__c

Represents the program that the patient is affiliated with.

## Supported Calls

create(), delete(), describeLayout(), getDeleted(), getUpdated(), query(), `retrieve()`, search(), undelete(), update(), upsert()

## Fields

### Account__c

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Lookup to the Account object.

### EndDate__c

-   **Type**: date
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The date when the patient’s enrollment in the program ends.

### IsActive__c

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Indicates whether the enrollment of the person in the associated program is active.

### Program__c

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: The program in which the patient is enrolled.

### Recalculate__c

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Indicates whether new and relevant information about the patient has been received that triggers a recalculation of the appropriate program metrics.

### Provider

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Name of the physician or other healthcare provider.

### StartDate__c

-   **Type**: date
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The date when the patient’s enrollment in the program ends.

### Status__c

-   **Type**: picklist
-   **Properties**: Create, Defaulted on create, Filter, Group, Nillable, Sort, Update
-   **Description**: The status of the patient’s Medicare Chronic Care Management (CCM) program. Picklist values: Declined, In Progress, In Program, and Potential. The default is In Progress.

## Usage

Use this object to manage a patient’s enrollment information for a particular program.

