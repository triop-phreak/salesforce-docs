---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 103f3c6c00c83556c6db38dbe5f9d7e85779d8a79b2863c46033b940f733dad0
title: ReciprocalRole__c
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/sforce-api-objects-reciprocalrole__c.md
canonical_url: https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-objects-reciprocalrole__c.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1506a8b903c276d90d062a524ae6806921fd0c04ce4dd60ea15e566b99432e28
products:
  - Health
---

# ReciprocalRole__c

Represents an inverse role. For example, if one role is parent, the reciprocal role is child.

## Supported Calls

create(), delete() ,describeLayout(), describeSObjects(), getDeleted(), getUpdated(), query(), retrieve(), search(), undelete(), update(), upsert()

## Fields

### CreateInverseRole__c

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Indicates whether the corresponding reciprocal role record is created automatically for the inverse role (`true`) or not (`false`).

### InverseRelationship__c

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Uniquely identifies the relationship between `Role` and `InverseRole__c` so that it can be referenced by a trigger that creates the inverse relationship record.

### InverseRole__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The other role that is related.

### Name

-   **Type**: string
-   **Properties**: Create, Defaulted on create, Filter, Group, idLookup, Nillable, Sort, Update
-   **Description**: The name of the role. Limit: 255 characters.

### OwnerId

-   **Type**: reference
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: ID of the record owner.

### RelationshipType__c

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Picklist values: Account Account Relation, All, and Contact Contact Relation.

### Role

-   **Type**: string
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The role that an entity occupies in the relationship, such as a grandchild or a business proprietor.

