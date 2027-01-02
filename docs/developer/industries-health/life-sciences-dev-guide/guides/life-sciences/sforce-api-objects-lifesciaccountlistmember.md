---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 96e10a1a8650b7b4fddb42f085f1645600282654c2960f97fbc6db3b13ca4d97
title: LifeSciAccountListMember
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/life-sciences-dev-guide/guides/life-sciences/sforce-api-objects-lifesciaccountlistmember.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/sforce-api-objects-lifesciaccountlistmember.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 08b89ffcd7b193c6c027f5669a18e343294db2e9b86dcc543d4eacafe1f55d11
products:
  - Life Sciences
---

# LifeSciAccountListMember

Represents information about account static lists and routine. This object is available in API version 65.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

LifeSciAccountListMember isn't available in the Object Manager and can't be customized.

## Fields

### AccountId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Stores the identifier for the account associated with the static list or route.

    This is a relationship field.

-   **Relationship Name**: Account
-   **Refers To**: Account

### ContactPointAddressId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Stores the location details of an event in a route.

    This is a relationship field.

-   **Relationship Name**: ContactPointAddress
-   **Refers To**: ContactPointAddress

### DurationInMinutes

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: Stores the duration of the route event in minutes.

### LifeScienceAccountListId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: Stores the provider account list, which is a static list or a route.

    This is a relationship field.

-   **Relationship Name**: LifeScienceAccountList
-   **Relationship Type**: Master-detail
-   **Refers To**: LifeScienceAccountList (the master object)

### Name

-   **Type**: string
-   **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
-   **Description**: The name of the Life Science Account List Member.

### ProviderVisitOffsetDay

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: Stores the duration between the start date of the route and the date of the visit, in days.

### SourceSystemIdentifier

-   **Type**: string
-   **Properties**: Create, Filter, Group, idLookup, Nillable, Sort, Update
-   **Description**: The identifier of the record in the source system.

### SourceSystemName

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The name of the system from which data is loaded into the object.

### VisitStartTime

-   **Type**: time
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The start time of an event in a route in the 24-Hour format.

