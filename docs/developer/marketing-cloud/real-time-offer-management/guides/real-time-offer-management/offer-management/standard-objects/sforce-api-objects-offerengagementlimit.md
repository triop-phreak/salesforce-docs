---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0bba0dce9c0f8d2504cecb4b3e5c3d1b5cd7a869ea859ea81f2f06a6269715bc
title: OfferEngagementLimit
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/real-time-offer-management/guides/real-time-offer-management/offer-management/standard-objects/sforce-api-objects-offerengagementlimit.md
canonical_url: https://developer.salesforce.com/docs/marketing/real-time-offer-management/guide/sforce-api-objects-offerengagementlimit.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 624e87282219067ff378dac7b22d6714e3aabcae40112dfb4a876fe9677196ca
products:
  - Marketing
---

# OfferEngagementLimit

Represents a limit on how often an offer can be shown or sent to a customer over a rolling time period. This limit applies either to a specific engagement channel or across all channels combined.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### Description

-   **Type**: textarea
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: An optional explanation of what this limit does.

### EngagementChannelTypeId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The ID of the engagement channel this limit applies to. If this value is empty, the limit applies to all channels.

    This field is a relationship field.

-   **Relationship Name**: EngagementChannelType
-   **Refers To**: EngagementChannelType

### EngagementType

-   **Type**: picklist
-   **Properties**: Create, Defaulted on create, Filter, Group, Restricted picklist, Sort, Update
-   **Description**: Specifies the type of the engagement event.

Possible values are:

-   `Click`
-   `Send`
-   `View`

The default value is `View`.

### Frequency

-   **Type**: int
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The time period for sending offer engagements, measured in the selected unit.

### LastReferencedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The most recent date on which a user referenced this record.

### LastViewedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The most recent date on which a user viewed this record.

### MaximumCount

-   **Type**: int
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The maximum number of times the offer can reach a customer in the specified time period.

### Name

-   **Type**: string
-   **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
-   **Description**: The name of the offer engagement limit.

### OfferId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: The ID of the offer whose engagement frequency is limited.

    This field is a relationship field.

-   **Relationship Name**: Offer
-   **Relationship Type**: Master-detail
-   **Refers To**: Offer (the master object)

### TimePeriodUnit

-   **Type**: picklist
-   **Properties**: Create, Defaulted on create, Filter, Group, Restricted picklist, Sort, Update
-   **Description**: Specifies the unit for the time period.

Possible values are:

-   `Days`
-   `Months`
-   `Weeks`

The default value is `Days`.
