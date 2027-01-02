---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 53abe980005dbda44bcad06cd7c2733075926eb0a6b04864e380442b4572fe62
title: ContactContactRelationMember
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/sforce-api-objects-contactcontactrelationmember.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-objects-contactcontactrelationmember.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 324cdbc5b0f5c15d89fe38c4d8aeab1079a0e33bb25a203d16acc98260064280
products:
  - Financial Services
---

# ContactContactRelationMember

Represents an individual that has a relationship with another contact. Reserved for Salesforce internal use.

**note:** Where possible, we changed noninclusive terms to align with our company value of Equality. We maintained certain terms to avoid any effect on customer implementations.

## Supported Calls

create(), delete(), describeLayout(), describeSObjects(), getDeleted(), getUpdated(), query(), retrieve(), search(), undelete(), update(), upsert()

## Fields

### Active__c

-   **Type**: boolean
-   **Properties**: Defaulted on create, Filter, Group, Sort
-   **Description**: Calculated status of the member contact’s involvement in the relationship, based on `EndDate__c` of `ContactContactRelation`.

### Contact__c

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Lookup to `Contact`

### EndDate__c

-   **Type**: date
-   **Properties**: Filter, Group, Nillable, Sort
-   **Description**: End date of the member contact’s involvement in the relationship. Calculated based on `EndDate__c` of `ContactContactRelation`.

### Name

-   **Type**: string
-   **Properties**: Defaulted on create, Filter, idLookup, Sort
-   **Description**: Auto-number identifier for the member contact’s involvement in the relationship.

### Origin__c

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Indicates which side of the relationship the member contact is associated with: `RelatedContact__c` (`true`) or `Contact__c` (`false`).

### RelatedContact__c

-   **Type**: string
-   **Properties**: Filter, Nillable, Sort
-   **Description**: Name of the related contact. Calculated based on the value of `Origin__c`.

### RelatedContactRole__c

-   **Type**: string
-   **Properties**: Filter, Nillable, Update
-   **Description**: Role that `RelatedContact__c` occupies in the relationship. Calculated based on the value of `Origin__c`.

### Relation__c

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort,
-   **Description**: Detail side of the master-detail relationship with `ContactContactRelation`.

### RelationLink__c

-   **Type**: string
-   **Properties**: Filter, Nillable, Sort
-   **Description**: HTML link to the `Contact__c` or `RelatedContact__c`. Calculated based on the value of `Origin__c`.

### Role__c

-   **Type**: string
-   **Properties**: Filter, Nillable, Sort
-   **Description**: Role that the member contact occupies in the relationship. Calculated based on the value of `Origin__c` and `Role__c` of `ContactContactRelation`.

### StartDate__c

-   **Type**: date
-   **Properties**: Filter, Group, Nillable, Sort
-   **Description**: Start date of the member contact’s involvement in the relationship. Calculated based on `StartDate__c` of `ContactContactRelation`.

