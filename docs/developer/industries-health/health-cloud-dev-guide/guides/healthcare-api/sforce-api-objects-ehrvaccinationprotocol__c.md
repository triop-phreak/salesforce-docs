---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8d87b3f92455b74fd913afca03919282365846a51d096cd966f32dc87ce1c39c
title: EhrVaccinationProtocol__c
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/sforce-api-objects-ehrvaccinationprotocol__c.md
canonical_url: https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-objects-ehrvaccinationprotocol__c.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f14903a9a20841168f1a2e77274512871cc8b3abe502d5545abf1ab7a319bde2
products:
  - Health
---

# EhrVaccinationProtocol__c

Represents information about the protocol under which a vaccine is administered.

## Supported Calls

create(), delete(), describeLayout(), describeSObjects(), getDeleted(), getUpdated(), query(), retrieve(), search(), undelete(), update(), upsert()

## Fields

### Authority255__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The authority who published the protocol. Limit: 255 characters.

### Authority__c

-   **Type**: textarea
-   **Properties**: Create, Nillable, Update
-   **Description**: The long text description of the authority who published the protocol. Limit: 255 characters.

### Description__c

-   **Type**: textarea
-   **Properties**: Create, Nillable, Update
-   **Description**: The long text description of the protocol under which a vaccine is administered.

### DoseReasonLabel__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The human-readable label that represents an explanation as to why an immunization event counts or doesn’t count against the protocol.

### DoseSequence__c

-   **Type**: double
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The dose number within a series of doses.

### DoseStatusCode__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The system-defined code that indicates whether the immunization event counts or doesn’t count against the protocol.

### DoseStatusLabel__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The human-readable label that indicates whether the immunization event counts or doesn’t count against the protocol.

### DoseStatusReasonCode__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The system-defined code that represents an explanation as to why an immunization event counts or doesn’t count against the protocol.

### DoseStatusReasonSystem__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The system that defines an explanation as to why an immunization event counts or doesn’t count against the protocol.

### DoseStatusSystem__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The system that defines whether an immunization event counts or doesn’t count against the protocol.

### DoseTargetCode__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The system-defined code that represents the disease that the dose targets.

### DoseTargetLabel__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The human-readable label that represents the disease that the dose targets.

### DoseTargetSystem__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The system that defines the disease that the dose targets.

### Immunization__c

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: Information about an immunization event.

### IsRestricted__c

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Indicates whether or not this field has restricted visibility based on sharing rules.

### IsVisibleOnPatientCard__c

-   **Type**: boolean
-   **Properties**: Defaulted on create, Filter, Group
-   **Description**: Indicates whether or not this field appears on the patient card.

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
-   **Description**: The EHR vaccination protocol ID. Limit: 255 characters.

### Series__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The name of the vaccine series: a possible path to achieve presumed immunity against a disease, within the context of an authority.

### SeriesDoses__c

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The recommended number of doses for achieving immunity.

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

