---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0ac737c7b889d1bd01931c569ad7776099c44c9899f002a73fab11932f52ab7c
title: EhrProcedure__c
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/sforce-api-objects-procedure__c.md
canonical_url: https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-objects-procedure__c.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: fc30e62cb3e9c85ad4b1493f379100f634e24d0842d3dd5f78a0889dd43feb41
products:
  - Health
---

# EhrProcedure__c

A medical action that is or was performed on a patient. This can be a physical intervention like an operation, or less invasive like counseling or hypnotherapy.

## Supported Calls

create(), delete(), describeLayout(), getDeleted(), getUpdated(), query(), retrieve(), search(), undelete(), update(), upsert()

This packaged object has a standard object counterpart in the Clinical Data Model. We recommend using the standard object because it’s more closely aligned with FHIR v4.0.

## Fields

### Account__c

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The person account that represents the patient.

### BodySite__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Anatomical location for the procedure.

### Category__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: High-level categorization of the procedure.

### Code__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Industry-standard code for the procedure.

### CodeLabel__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Industry-standard name for the procedure.

### Complication__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Code that identifies any resulting complication.

### Encounter__c

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: Encounter associated with the procedure.

### FollowUpInstructions__c

-   **Type**: textarea
-   **Properties**: Create, Nillable, Update
-   **Description**: Instructions for follow-up care.

### ItemsUsed__c

-   **Type**: textarea
-   **Properties**: Create, , , Nillable, , Update
-   **Description**: Items used during the procedure.

### Location__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Physical location where the procedure was performed, such as a clinic or medical office.

### Notes__c

-   **Type**: textarea
-   **Properties**: Create, Nillable, Update
-   **Description**: Additional information about the procedure.

### NotPerformed__c

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Whether the procedure was not performed as scheduled.

### Outcome__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Result of the procedure.

### PerformedDateTime__c

-   **Type**: dateTime
-   **Properties**: Create, Filter, , Nillable, Sort, Update
-   **Description**: Date and time that the procedure was performed.

### Reason1__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Reason that the procedure was requested.

### Reason2__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Reason that the procedure was requested.

### Reason3__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Reason that the procedure was requested.

### Reason4__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Reason that the procedure was requested.

### ReasonNotPerformed__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Reason that the procedure was not performed.

### Report__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Name of the report related to the procedure.

### Request__c

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Reference to the request for the procedure.

### SourceSystemId__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, idLookup, Nillable, Sort, Update
-   **Description**: Record ID from a system outside of Salesforce.

### Status_c

-   **Type**: picklist
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: Status of the procedure. Picklist values: Completed, Entered in Error, In Progress, Not Completed.

