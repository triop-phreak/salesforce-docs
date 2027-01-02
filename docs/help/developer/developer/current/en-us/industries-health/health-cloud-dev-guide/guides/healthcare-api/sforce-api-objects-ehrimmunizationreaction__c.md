---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a8055d127d671f2d99effb6582eb433885319b20c0cdf964af04522f7ab57057
title: EhrImmunizationReaction__c
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/sforce-api-objects-ehrimmunizationreaction__c.md
canonical_url: https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-objects-ehrimmunizationreaction__c.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8d1fc75da907dcb25a4e62dc81f6b8ac98517978da33a31690eca9518ea7c28d
products:
  - Health
---

# EhrImmunizationReaction__c

Represents categorical data indicating that an adverse event is associated in time with an immunization.

## Supported Calls

create(), delete(), describeLayout(), describeSObjects(), getDeleted(), getUpdated(), query(), retrieve(), search(), undelete(), update(), upsert()

This packaged object has a standard object counterpart in the Clinical Data Model. We recommend using the standard object because it’s more closely aligned with FHIR v4.0.

## Fields

### Account__c

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: The person account that represents the patient in Lightning Platform.

### Details__c

-   **Type**: textarea
-   **Properties**: Create, Nillable, Update
-   **Description**: Additional information about the reaction.

### EhrObservation__c

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Measurements and assertions made regarding a patient or device. Lookup to EhrObservation__c.

### Immunization__c

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Information about the administration of vaccines to patients. Lookup to EhrImmunization__c.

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

### Name

-   **Type**: string
-   **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
-   **Description**: The EHR immunization reaction ID. Limit: 255 characters.

### Reaction255__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Details about a reaction that follows an immunization. Limit: 255 characters.

### Reaction__c

-   **Type**: textarea
-   **Properties**: Create, Nillable, Update
-   **Description**: The long text description of a reaction that follows an immunization.

### ReactionStartDate__c

-   **Type**: dateTime
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The date when the reaction to the immunization first occurred.

### SelfReported__c

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Whether the reaction was self-reported (`true`) or not (`false`). The default checkbox value is deselected.

### SourceSystem__c

-   **Type**: string
-   **Properties**: Create, Defaulted on create, Filter, Group, Nillable, Sort, Update
-   **Description**: A name that identifies the system that created the record and owns update rights to it.

### SourceSystemId__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, idLookup, Nillable, Sort, Update
-   **Description**: The ID of an external record. This field can't be encrypted.

### SourceSystemModified__c

-   **Type**: dateTime
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The most recent date when the integration system wrote the record from the source record.

