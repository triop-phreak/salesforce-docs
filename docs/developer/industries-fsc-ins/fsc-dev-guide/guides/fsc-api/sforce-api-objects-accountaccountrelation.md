---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5d13ae88f4d1837a6cddb8e095f38c5a1346489503a0a683e9de7756ff024d53
title: FinServ_AccountAccountRelation__c
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/sforce-api-objects-accountaccountrelation.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-objects-accountaccountrelation.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d739a416a4a843f688f87cf69679a333927a093b631226ce7199563452dfb8ae
products:
  - Financial Services
---

# FinServ_AccountAccountRelation__c

Represents a relationship between two accounts, such as between a household and a business account.

## Supported Calls

create(), delete(), describeLayout(), describeSObjects(), getDeleted(), getUpdated(), query(), retrieve(), undelete(), update(), upsert()

## Fields

**note:** To avoid DML errors on insert, read-only access at minimum is required for all fields that have a default value.

## Fields

### Account__c

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Account that `RelatedAccount__c` is related from.

### Active__c

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Indicates whether the relationship is active (`true`) or not (`false`).
-   **Default value**: `false`

### CurrencyIsoCode

-   **Type**: picklist
-   **Properties**: Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: If multiple currencies is enabled, contains the currency ISO code associated with the record.

### DeclarationType__c

-   **Type**: multipicklist
-   **Properties**: Create, Filter, Nillable, Update
-   **Description**: Specifies the formal manner or approach used to officially state the stakeholder's role or position.
-   **Possible values**:

    -   `Official Register`
    -   `Primary Research`
    -   `Self declaration`
    -   `Third Party`
    -   `Verified`

### EndDate__c

-   **Type**: date
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Date when the relationship ended.

### ExternalId__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, idLookup, Nillable, Sort, Update
-   **Description**: ID that uniquely identifies the relationship in an external data source.

### InverseRelationship__c

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Uniquely identifies the relationship between `Account` and `RelatedAccount__c` so that it can be referenced by a trigger that creates the inverse relationship record.

### IsShareholder__c

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Indicates whether the stakeholder is a shareholder (true) or not (false).
-   **Default value**: `false`

### Name

-   **Type**: string
-   **Properties**: Defaulted on create, Filter, idLookup, Sort
-   **Description**: Auto-number identifier for the relationship. Label is `Account Relation Name`.

### OwnerId

-   **Type**: reference
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: ID of the user who created the relationship record.

### RelatedAccount__c

-   **Type**: reference
-   **Properties**: Filter, Group, Nillable, Sort
-   **Description**: Account that `Account__c` is related to.

### Role__c

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: Role that describes how `RelatedAccount__c` is related to `Account__c`.

### ShareholderHierarchyLevel__c

-   **Type**: int
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Specifies the hierarchical level between the account and the intermediate shareholder. The shareholder hierarchy level is applicable only to an intermediate share holder.

### ShareholderHierarchyRole__c

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Specifies the shareholder's ownership type.
-   **Possible values**:

    -   `Domestic Ultimate Owner`
    -   `Immediate Shareholder`
    -   `Intermediate Shareholder`
    -   `Ultimate Beneficial Owner`

### ShareholderType__c

-   **Type**: multipicklist
-   **Properties**: Create, Filter, Nillable, Update
-   **Description**: Specifies the type of the shareholder.
-   **Possible values**:

    -   `Shareholding`
    -   `Voting Rights`
    -   `Beneficiary of a Trust`
    -   `Sole Proprietor`
    -   `Partner`

### SourceSystemId__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, idLookup, Nillable, Sort, Update
-   **Description**: ID that uniquely identifies the relationship in an external data source.

### StartDate__c

-   **Type**: date
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Date when the relationship started.

### TotalSharePercent__c

-   **Type**: percent
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The total percentage of shares owned by the stakeholder, combining both direct and indirect ownership.

