---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9fedda2827c2724f8f8127783ce0e545b89cca1b71fa240d1544395215dc7cc8
title: AdvAcctFrcstDisplayGroup
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-mfg-auto/mfg-api-devguide/guides/manufacturing-api/mfg-advacctfrcstdisplaygroup-tooling-api.md
canonical_url: https://developer.salesforce.com/docs/industries/mfg-api-devguide/guide/mfg-advacctfrcstdisplaygroup-tooling-api.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f990a6589839ea647fb6816738ae9582a73d3500b11da31af1c27b3ee101843c
products:
  - Manufacturing
---

# AdvAcctFrcstDisplayGroup

Represents information about the groups for the advanced account forecast set measures or dimensions. This object is available in API version 57.0 and later.

## Supported SOAP Calls

`create()`, `delete()`, `describeSObjects()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Supported REST API Methods

`DELETE`, `GET`, `HEAD`, `PATCH`, `POST`, `Query`

## Fields

### AdvAccountForecastSetId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The forecast set associated with the advanced account forecast display group. This field is a polymorphic relationship field.
- **Relationship name**: AdvAccountForecastSet
- **Relationship type**: Lookup
- **Refers to**: AdvAccountForecastSet, SalesAgreementSettings

### AdvAcctFrcstDisplayGroupName

- **Type**: string
- **Properties**: Create, Filter, Group, idLookup, Sort, Update
- **Description**: The name of the advanced account forecast group.

### GroupType

- **Type**: picklist
- **Properties**: Create, Filter, Group, Restricted picklist, Sort, Update
- **Description**: Specifies the category for the display group.
- **Possible value**: `MEASURE`

### IsDefault

- **Type**: boolean
- **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
- **Description**: Indicates whether the display group is the default group. The default value is `false`.

### UserProfileId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The quantity metrics that are selected for display in the account forecast in a specified sequence. There can be a maximum of 10 comma-separated metric names in this list.

### DisplayedRevenueMetrics

- **Type**: textarea
- **Properties**: Filter, Sort
- **Description**: The profile for which the display group is applicable. This field is a relationship field.
- **Relationship name**: UserProfile
- **Relationship type**: Lookup
- **Refers to**: Profile
