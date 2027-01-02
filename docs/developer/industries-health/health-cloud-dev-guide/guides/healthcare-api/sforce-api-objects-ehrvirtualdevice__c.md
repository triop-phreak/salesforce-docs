---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d0978c86e382fcfce95afed8bd740a562e501c08708e74cbcf62ff2fb1383df1
title: EhrVirtualDevice__c
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/sforce-api-objects-ehrvirtualdevice__c.md
canonical_url: https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-objects-ehrvirtualdevice__c.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a797c0791942f134e317447798838fbcc1245391ce94431ef6a50ff9b5352ffe
products:
  - Health
---

# EhrVirtualDevice__c

Represents a group of related data items.

## Supported Calls

create(), delete(), describeLayout(), describeSObjects(), getDeleted(), getUpdated(), query(), retrieve(), search(), undelete(), update(), upsert()

## Fields

### Code__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The system-defined code that represents the virtual device.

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
-   **Description**: The EHR virtual device ID. Limit: 255 characters.

### OwnerId

-   **Type**: reference
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: The ID of the user who owns this record.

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

