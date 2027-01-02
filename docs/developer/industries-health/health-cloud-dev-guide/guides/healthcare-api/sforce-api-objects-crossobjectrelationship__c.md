---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 75310930f768524e494ba12cdf876c84b1b0dfd6e20805bc7bc8103ce0976f10
title: CrossObjectRelationship__c
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/sforce-api-objects-crossobjectrelationship__c.md
canonical_url: https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-objects-crossobjectrelationship__c.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: bb38c8e0bbecf4c309d1dce7b7c4a68ec87f1892355a7680851e32632e680988
products:
  - Health
---

# CrossObjectRelationship__c

Represents a relationship between two objects (for example, patient Account and EhrPatient__c) used in patient list view pages.

## Supported Calls

create(), delete(), describeLayout(), describeSObjects(), getDeleted(), getUpdated(), query(), retrieve(), search(), undelete(), update(), upsert()

## Fields

### FromObject__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The related from object.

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
-   **Properties**: Create, Defaulted on create, Filter, Group, idLookup, Nillable, Sort, Update
-   **Description**: The name of the relationship between the objects. Limit: 255 characters.

### OwnerId

-   **Type**: reference
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: The owner of the record.

### Relationship__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The relationship between the objects.

### ReverseRelationship__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The reverse relationship between the objects.

### ToObject__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The related to object.

