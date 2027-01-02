---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0dad87d5243f30cbbf11a629ae1a6a89e6caf6d1fae1c9dd9a8d0bdd06d63256
title: FinServ AuthorizationForm Custom Fields
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/sforce-api-objects-authorizationform.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-objects-authorizationform.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 09207a0dcc0b0df5e2f0955f9a84d979c007d7ee36b319bd6f58ce3d8407a452
products:
  - Financial Services
---

# FinServ AuthorizationForm Custom Fields

Represents the specific version and effective dates of a form that is associated with consent, such as a privacy policy or terms and conditions. This object is available in API version 53.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### AssociatedRegulation\_\_c

- **Type**: string
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The specific regulation to which this authorization form is related.

### ConsentDurationDayCount\_\_c

- **Type**: int
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: Represents the number of days for which this Authorization Form is valid for, upon providing consent.

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [AuthorizationFormHistory](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-associated-objects-history.md)

  - : History is available for tracked fields of the object.

- [AuthorizationFormShare](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-associated-objects-share.md)

  - : Sharing is available for the object.
