---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 44ffece2da70d2fb5d63617abf60597f1a8de4e2b513ab1b5e1d3a9a3cb2629f
title: ContactContactRelation__c
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/sforce-api-objects-contactcontactrelation__c.md
canonical_url: https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-objects-contactcontactrelation__c.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1c0b4108a02da5963b344ed724cbea13ddbb5e162103404db41f7d7b032339d1
products:
  - Health
---

# ContactContactRelation__c

Represents a relationship between two contacts, each with a distinct role in relation to the other.

## Supported Calls

create(), delete(), describeLayout(), describeSObjects(), getDeleted(), getUpdated(), query(), retrieve(), search(), undelete(), update(), upsert()

## Fields

### Active__c

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Indicates whether the relationship is active (`true`) or not (`false`). The default checkbox value is selected.

### Contact__c

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Contact that `RelatedContact__c` is related from.

### EndDate__c

-   **Type**: date
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The last date when the relationship between contacts is valid.

### ExternalId__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, idLookup, Nillable, Sort, Update
-   **Description**: An external ID that inhibits any duplicate definitions from `FromContact` - `Role` - `ToContact`.

### Name

-   **Type**: string
-   **Properties**: Create, Defaulted on create, Filter, Group, idLookup, Nillable, Sort, Update
-   **Description**: The name of the relationship between the contacts. Limit: 255 characters.

### OwnerId

-   **Type**: reference
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: The ID of the user who owns this record.

### RelatedContact__c

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Contact that `RelatedContact__c` is related to.

### Role__c

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: Role that describes how `RelatedContact__c` is related to `Contact__c`

### StartDate__c

-   **Type**: date
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The first date when the relationship between the contacts is valid (not when the object was created).

## Usage

This resource tracks each contact’s relation to the other.

