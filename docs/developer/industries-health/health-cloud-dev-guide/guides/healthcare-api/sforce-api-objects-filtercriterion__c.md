---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 13d8a009a3666759d1685530e3c60522731ada01ef7a5f9d5b7f68e5dbe20ca3
title: FilterCriterion__c
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/sforce-api-objects-filtercriterion__c.md
canonical_url: https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-objects-filtercriterion__c.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 138dea8b8823847b5ded791aae5f4b6a8867cab610bf220093fb2389ceb2bf34
products:
  - Health
---

# FilterCriterion__c

Represents the filter criteria for the patient segmentation functionality. Consists of a list of filter conditions and a list of columns that display as part of the filter view on the patient list view page.

## Supported Calls

create(), delete(),describeLayout(), describeSObjects(), getDeleted(), getUpdated(), query(), retrieve(), search(), undelete(), update(), upsert()

## Fields

### Grouping__c

-   **Type**: textarea
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Grouping of the filter items.

### IsWaveList__c

-   **Type**: boolean
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: Indicates whether a patient list originated from the Wave for Health Cloud app.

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
-   **Description**: The name of the filter criterion. Limit: 255 characters.

### ObjectName__c

-   **Type**: textarea
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The name of the object.

### OwnerId

-   **Type**: reference
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: ID of the record’s owner.

