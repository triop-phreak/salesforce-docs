---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: dff0ab049c0578b1e62fdd165d43f66a829ea82037584aec13e81cdd6ea8a148
title: FinServ AuthorizationFormText Custom Fields
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/sforce-api-objects-authorizationformtext.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-objects-authorizationformtext.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5c22418190305abe6ed969ee5107a2a297055370c4f3e0e3aab48ed5a5c1f0a3
products:
  - Financial Services
---

# FinServ AuthorizationFormText Custom Fields

Represents an authorization form’s text and language settings. This object is available in API version 53.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### IsActive\_\_c

- **Type**: boolean
- **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
- **Description**: There can only be one Active Authorization Form Text at any given time with an Auth Form and locale combination. When a Consent Request is sent on a Data Use Purpose, all of the active authorization forms associated with the Data Use Purpose are selected, and all of the active authorization form text on the authorization forms is served to the person providing consent.

### IsReadOnly\_\_c

- **Type**: boolean
- **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
- **Description**: The form is read only and not editable. When you make an Authorization Form Text active at any point, IsReadOnly must be permanently false.

### LastActivationDateTime\_\_c

- **Type**: dateTime
- **Properties**: Create, Filter, Nillable, Sort, Update
- **Description**: You can sort the list of authorization texts based on their most recent activation date.

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [AuthorizationFormTextFeed](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-associated-objects-feed.md)

  - : Feed tracking is available for the object.

- [AuthorizationFormTextHistory](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-associated-objects-history.md)

  - : History is available for tracked fields of the object.
