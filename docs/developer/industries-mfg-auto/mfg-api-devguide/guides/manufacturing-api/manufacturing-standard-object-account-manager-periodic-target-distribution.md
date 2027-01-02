---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4f979d576d7b49cac01dfafbe88bbaef8ed368301bbf62ed7d4d4a29f69cedef
title: AcctMgrPeriodicTargetDstr
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-mfg-auto/mfg-api-devguide/guides/manufacturing-api/manufacturing-standard-object-account-manager-periodic-target-distribution.md
canonical_url: https://developer.salesforce.com/docs/industries/mfg-api-devguide/guide/manufacturing-standard-object-account-manager-periodic-target-distribution.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 17e5b2109e04c1065ba5fc8fde19646bfe869a1cca88498afc34f1a9120a3e15
products:
  - Manufacturing
---

# AcctMgrPeriodicTargetDstr

Represents the target value of each period of an account manager target. It is a foreign key to either an account manager target and an account manager target distribution. It has twelve fields for periods and twelve corresponding fields to hold the target value.  This object is available in API version 49.0 and later.

## Supported Calls

`describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `update()`

## Fields

### AcctMgrTargetDstrId

-   **Type**: reference
-   **Properties**: Filter, Group, Nillable, Sort, Update
-   **Description**: The ID of an AcctMgrTargetDstr object.

    This field is a relationship field.

-   **Relationship Name**: AcctMgrTargetDstr
-   **Refers To**: AcctMgrTargetDstr

### AcctMgrTargetId

-   **Type**: reference
-   **Properties**: Filter, Group, Sort
-   **Description**: The ID of an account manager target.

    This field is a relationship field.

-   **Relationship Name**: AcctMgrTarget
-   **Relationship Type**: Master-detail
-   **Refers To**: AcctMgrTarget (the master object)

### FiscalPeriodId

-   **Type**: reference
-   **Properties**: Filter, Group, Nillable, Sort, Update
-   **Description**: The ID of the fiscal year for an account manager target.

    This field is a relationship field.

-   **Relationship Name**: FiscalPeriod
-   **Refers To**: Period

### LastReferencedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp when the current user last accessed this record indirectly, for example, through a list view or related record.

### LastViewedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp when the current user last viewed this record or list view. If this value is null, and `LastReferenceDate` is not null, the user accessed this record or list view indirectly.

### Name

-   **Type**: string
-   **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
-   **Description**: The user-defined name of an account manager target.

### Period10Id

-   **Type**: reference
-   **Properties**: Filter, Group, Nillable, Sort, Update
-   **Description**: The ID of the 10th period of an account manager target distribution.

    This field is a relationship field.

-   **Relationship Name**: Period10
-   **Refers To**: Period

### Period10TargetCurrencyValue

-   **Type**: currency
-   **Properties**: Filter, Nillable, Sort, Update
-   **Description**: The value of the 10th period of an account manager target distribution that has the measure type as `Currency`.

### Period10TargetValue

-   **Type**: double
-   **Properties**: Filter, Nillable, Sort, Update
-   **Description**: The value of the 10th period of an account manager target distribution that has the measure type as `Other`.

### Period11Id

-   **Type**: reference
-   **Properties**: Filter, Group, Nillable, Sort, Update
-   **Description**: The ID of the 11th period of an account manager target distribution.

    This field is a relationship field.

-   **Relationship Name**: Period11
-   **Refers To**: Period

### Period11TargetCurrencyValue

-   **Type**: currency
-   **Properties**: Filter, Nillable, Sort, Update
-   **Description**: The value of the 11th period of an account manager target distribution that has the measure type as `Currency`.

### Period11TargetValue

-   **Type**: double
-   **Properties**: Filter, Nillable, Sort, Update
-   **Description**: The value of the 11th period of an account manager target distribution that has the measure type as `Other`.

### Period12Id

-   **Type**: reference
-   **Properties**: Filter, Group, Nillable, Sort, Update
-   **Description**: The ID of the 12th period of an account manager target distribution.

    This field is a relationship field.

-   **Relationship Name**: Period12
-   **Refers To**: Period

### Period12TargetCurrencyValue

-   **Type**: currency
-   **Properties**: Filter, Nillable, Sort, Update
-   **Description**: The value of the 12th period of an account manager target distribution that has the measure type as `Currency`.

### Period12TargetValue

-   **Type**: double
-   **Properties**: Filter, Nillable, Sort, Update
-   **Description**: The value of the 12th period of an account manager target distribution that has the measure type as `Other`.

### Period1Id

-   **Type**: reference
-   **Properties**: Filter, Group, Nillable, Sort, Update
-   **Description**: The ID of the first period of an account manager target distribution.

    This field is a relationship field.

-   **Relationship Name**: Period1
-   **Refers To**: Period

### Period1TargetCurrencyValue

-   **Type**: currency
-   **Properties**: Filter, Nillable, Sort, Update
-   **Description**: The value of the first period of an account manager target distribution that has the measure type as `Currency`.

### Period1TargetValue

-   **Type**: double
-   **Properties**: Filter, Nillable, Sort, Update
-   **Description**: The value of the first period of an account manager target distribution that has the measure type as `Other`.

### Period2Id

-   **Type**: reference
-   **Properties**: Filter, Group, Nillable, Sort, Update
-   **Description**: The ID of the second period of an account manager target distribution.

    This field is a relationship field.

-   **Relationship Name**: Period2
-   **Refers To**: Period

### Period2TargetCurrencyValue

-   **Type**: currency
-   **Properties**: Filter, Nillable, Sort, Update
-   **Description**: The value of the second period of an account manager target distribution that has the measure type as `Currency`.

### Period2TargetValue

-   **Type**: double
-   **Properties**: Filter, Nillable, Sort, Update
-   **Description**: The value of the second period of an account manager target distribution that has the measure type as `Other`.

### Period3Id

-   **Type**: reference
-   **Properties**: Filter, Group, Nillable, Sort, Update
-   **Description**: The ID of the third period of an account manager target distribution.

    This field is a relationship field.

-   **Relationship Name**: Period3
-   **Refers To**: Period

### Period3TargetCurrencyValue

-   **Type**: currency
-   **Properties**: Filter, Nillable, Sort, Update
-   **Description**: The value of the third period of an account manager target distribution that has the measure type as `Currency`.

### Period3TargetValue

-   **Type**: double
-   **Properties**: Filter, Nillable, Sort, Update
-   **Description**: The value of the third period of an account manager target distribution that has the measure type as `Other`.

### Period4Id

-   **Type**: reference
-   **Properties**: Filter, Group, Nillable, Sort, Update
-   **Description**: The ID of the fourth period of an account manager target distribution.

    This field is a relationship field.

-   **Relationship Name**: Period4
-   **Refers To**: Period

### Period4TargetCurrencyValue

-   **Type**: currency
-   **Properties**: Filter, Nillable, Sort, Update
-   **Description**: The value of the fourth period of an account manager target distribution that has the measure type as `Currency`.

### Period4TargetValue

-   **Type**: double
-   **Properties**: Filter, Nillable, Sort, Update
-   **Description**: The value of the fourth period of an account manager target distribution that has the measure type as `Other`.

### Period5Id

-   **Type**: reference
-   **Properties**: Filter, Group, Nillable, Sort, Update
-   **Description**: The ID of the fifth period of an account manager target distribution.

    This field is a relationship field.

-   **Relationship Name**: Period5
-   **Refers To**: Period

### Period5TargetCurrencyValue

-   **Type**: currency
-   **Properties**: Filter, Nillable, Sort, Update
-   **Description**: The value of the fifth period of an account manager target distribution that has the measure type as `Currency`.

### Period5TargetValue

-   **Type**: double
-   **Properties**: Filter, Nillable, Sort, Update
-   **Description**: The value of the fifth period of an account manager target distribution that has the measure type as `Other`.

### Period6Id

-   **Type**: reference
-   **Properties**: Filter, Group, Nillable, Sort, Update
-   **Description**: The ID of the sixth period of an account manager target distribution.

### Period6TargetCurrencyValue

-   **Type**: currency
-   **Properties**: Filter, Nillable, Sort, Update
-   **Description**: The value of the sixth period of an account manager target distribution that has the measure type as `Currency`.

### Period6TargetValue

-   **Type**: double
-   **Properties**: Filter, Nillable, Sort, Update
-   **Description**: The value of the sixth period of an account manager target distribution that has the measure type as `Other`.

### Period7Id

-   **Type**: reference
-   **Properties**: Filter, Group, Nillable, Sort, Update
-   **Description**: The ID of the seventh period of an account manager target distribution.

    This field is a relationship field.

-   **Relationship Name**: Period7
-   **Refers To**: Period

### Period7TargetCurrencyValue

-   **Type**: currency
-   **Properties**: Filter, Nillable, Sort, Update
-   **Description**: The value of the seventh period of an account manager target distribution that has the measure type as `Currency`.

### Period7TargetValue

-   **Type**: double
-   **Properties**: Filter, Nillable, Sort, Update
-   **Description**: The value of the seventh period of an account manager target distribution that has the measure type as `Other`.

### Period8Id

-   **Type**: reference
-   **Properties**: Filter, Group, Nillable, Sort, Update
-   **Description**: The ID of the eighth period of an account manager target distribution.

    This field is a relationship field.

-   **Relationship Name**: Period8
-   **Refers To**: Period

### Period8TargetCurrencyValue

-   **Type**: currency
-   **Properties**: Filter, Nillable, Sort, Update
-   **Description**: The value of the eighth period of an account manager target distribution that has the measure type as `Currency`.

### Period8TargetValue

-   **Type**: double
-   **Properties**: Filter, Nillable, Sort, Update
-   **Description**: The value of the eighth period of an account manager target distribution that has the measure type as `Other`.

### Period9Id

-   **Type**: reference
-   **Properties**: Filter, Group, Nillable, Sort, Update
-   **Description**: The ID of the ninth period of an account manager target distribution.

    This field is a relationship field.

-   **Relationship Name**: Period9
-   **Refers To**: Period

### Period9TargetCurrencyValue

-   **Type**: currency
-   **Properties**: Filter, Nillable, Sort, Update
-   **Description**: The value of the ninth period of an account manager target distribution that has the measure type as `Currency`.

### Period9TargetValue

-   **Type**: double
-   **Properties**: Filter, Nillable, Sort, Update
-   **Description**: The value of the ninth period of an account manager target distribution that has the measure type as `Other`.

## Associated Object

This object has the following associated object. Unless noted, it is available in the same API version as this object.

**[AcctMgrPeriodicTargetDstrHistory](https://developer.salesforce.com/docs/industries/mfg-api-devguide/guide/sforce-api-associated-objects-history.md):** History is available for tracked fields of the object.

