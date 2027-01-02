---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d9f8b1aba7379a9a312d68616bff364879120d5cde327fbd1a10f8d02fb049df
title: CareProgramSiteContract
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/life-sciences-dev-guide/guides/life-sciences/sforce-api-objects-careprogramsitecontract.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/sforce-api-objects-careprogramsitecontract.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a863bbafdb47a80188de377c7a14477ae63a1feeea444afd5555f6a12df85386
products:
  - Life Sciences
---

# CareProgramSiteContract

Represents the association of a care program site and a contract. This object is available in API version 62.0 and later.

{% include "../../../shared/partials/resource-disclaimers-apis.md" %}

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### CareProgramSiteId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort
- **Description**: The parent care program site associated with the record that the sponsor intends to engage through a contract.

  This field is a relationship field.

- **Relationship Name**: CareProgramSite
- **Relationship Type**: Master-detail
- **Refers To**: CareProgramSite

### ContractId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort, Update
- **Description**: The contract associated with the record between the sponsor and the care program site.

  This field is a relationship field.

- **Relationship Name**: Contract
- **Refers To**: Contract

### LastReferencedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: The timestamp for when the current user last referenced a record related to this record.

### LastViewedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: The timestamp for when the current user last viewed this record. If this value is null, it’s possible that this record was referenced (LastReferencedDate) and not viewed.

### Name

- **Type**: string
- **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description**: The name of the care program site contract.

