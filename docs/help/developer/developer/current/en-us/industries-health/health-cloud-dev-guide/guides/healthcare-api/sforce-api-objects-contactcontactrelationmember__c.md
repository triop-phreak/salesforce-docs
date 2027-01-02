---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: aa3538af322c60d434008d8cc3fce4ea66a8c270c4e39963d02e8efdefc1bb2c
title: ContactContactRelationMember__c
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/sforce-api-objects-contactcontactrelationmember__c.md
canonical_url: https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-objects-contactcontactrelationmember__c.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: dd6148be87708c93e167751c3245077665db6e631bf8df1ed2d522e8a75abc52
products:
  - Health
---

# ContactContactRelationMember__c

Represents a contact’s role in a relationship with another contact.

## Supported Calls

create(), delete(), describeLayout(), describeSObjects(), getDeleted(), getUpdated(), query(), retrieve(), search(), undelete(), update(), upsert()

## Fields

### Contact__c

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Lookup to Contact.

### ContactContactRelation__c

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: A relationship between two contacts, each with a distinct role in relation to the other.

### EndDate__c

-   **Type**: date
-   **Properties**: Filter, Group, Nillable, Sort
-   **Description**: The last date when the relationship between contacts is valid.

### IsActive__c

-   **Type**: boolean
-   **Properties**: Defaulted on create, Filter, Group, Sort
-   **Description**: Whether the relationship between contacts is active (`true`) or not (`false`).

### IsOrigin__c

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Whether [x] is [origin?] (`true`) or not (`false`). The default checkbox value is deselected.

### Name

-   **Type**: string
-   **Properties**: Create, Defaulted on create, Filter, Group, idLookup, Nillable, Sort, Update
-   **Description**: The name of the contact relationship member. Limit: 255 characters.

### RelatedContact__c

-   **Type**: string
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The related contact.

### RelatedContactRole__c

-   **Type**: string
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The role of the related contact.

### RelationLink__c

-   **Type**: string
-   **Properties**: Filter, Nillable, Sort
-   **Description**:

### Role__c

-   **Type**: string
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The role of relationship.

### StartDate__c

-   **Type**: date
-   **Properties**: Filter, Group, Nillable, Sort
-   **Description**: The first date when the relationship between contacts is valid.

## Usage

Instances of this object are children of the ContactContactRelation__c instance that defines the relationship. For internal use.

