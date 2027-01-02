---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9042e14755c068daabc13796cf2eae787b84af37e308473ad7f6c59dc12161cf
title: AccountAccountRelationMember__c
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/sforce-api-objects-accountaccountrelationmember__c.md
canonical_url: https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-objects-accountaccountrelationmember__c.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: fdf6115951b86eadc5d22efc67bf1bd54874d2887b8f7b8d241d1cf9e7d59195
products:
  - Health
---

# AccountAccountRelationMember__c

Represents an account’s role within a relationship with another account.

## Supported Calls

create(), delete(), describeLayout(), describeSObjects(), getDeleted(), getUpdated(), query(), retrieve(), search(), undelete(), update(), upsert()

## Fields

### Account__c

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Lookup to Account.

### AccountAccountRelation__c

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: A relationship between two accounts, each with a distinct role in relation to the other.

### EndDate__c

-   **Type**: date
-   **Properties**: Filter, Group, Nillable, Sort
-   **Description**: The last date when the relationship between accounts was valid.

### IsActive__c

-   **Type**: boolean
-   **Properties**: Filter, Group, Sort
-   **Description**: Whether the relationship between accounts is active (`true`) or not (`false`).

### IsOrigin__c

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Whether [x] is [origin?] (`true`) or not (`false`). The default checkbox value is deselected.

### Name

-   **Type**: string
-   **Properties**: Create, Defaulted on create, Filter, Group, idLookup, Nillable, Sort, Update
-   **Description**: The name of the account relationship member. Limit: 255 characters.

### RelatedAccount__c

-   **Type**: string
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The related account.

### RelatedAccountRole__c

-   **Type**: string
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The role of the related account.

### RelationLink__c

-   **Type**: string
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The link between related account members.

### Role__c

-   **Type**: string
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The role of the account relationship member.

### StartDate__c

-   **Type**: date
-   **Properties**: Filter, Group, Nillable, Sort
-   **Description**: The first date when the relationship between accounts was valid.

## Usage

Instances of this object are children of the AccountAccountRelation__c instance that defines the relationship. For internal use.

