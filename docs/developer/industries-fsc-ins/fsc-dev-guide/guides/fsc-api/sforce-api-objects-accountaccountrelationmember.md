---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 745e39065eb5623c4cf9373f99a6209ddfa7e520310ca963cf5e62d8033bd326
title: AccountAccountRelationMember
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/sforce-api-objects-accountaccountrelationmember.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-objects-accountaccountrelationmember.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 18e865f40040673a440bbd4a42880e9beae432f6def5bb98edae35dcf10f22f5
products:
  - Financial Services
---

# AccountAccountRelationMember

Represents an account that has a relationship with another account. Reserved for Salesforce internal use.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### Account__c

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Lookup to `Account`.

### Active__c

-   **Type**: boolean
-   **Properties**: Defaulted on create, Filter, Group, Sort
-   **Description**: Calculated status of the member account’s involvement in the relationship, based on `EndDate__c` of `AccountAccountRelation`.

### EndDate__c

-   **Type**: date
-   **Properties**: Filter, Group, Nillable, Sort
-   **Description**: End date of the member account’s involvement in the relationship. Calculated based on `EndDate__c` of `AccountAccountRelation`.

### Name

-   **Type**: string
-   **Properties**: Defaulted on create, Filter, idLookup, Sort
-   **Description**: Auto-number identifier for the member account’s involvement in the relationship.

### Origin__c

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Indicates which side of the relationship the member account is associated with: `RelatedAccount__c` (`true`) or `Account__c` (`false`).

### RelatedAccount__c

-   **Type**: string
-   **Properties**: Filter, Nillable, Sort
-   **Description**: Name of the related account. Calculated based on the value of `Origin__c`.

### RelatedAccountRole__c

-   **Type**: string
-   **Properties**: Filter, Nillable, Sort
-   **Description**: Role that `RelatedAccount__c` occupies in the relationship. Calculated based on the value of `Origin__c`.

### Relation__c

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: Detail side of the master-detail relationship with `AccountAccountRelation`.

### RelationLink__c

-   **Type**: string
-   **Properties**: Filter, Nillable, Sort
-   **Description**: HTML link to the `Account__c` or `RelatedAccount__c`. Calculated based on the value of `Origin__c`.

### StartDate__c

-   **Type**: date
-   **Properties**: Filter, Group, Nillable, Sort
-   **Description**: Start date of the member account’s involvement in the relationship. Calculated based on `StartDate__c` of `AccountAccountRelation`.

