---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 499de8fc24c422d9e660c11a20a08f842461ddb170de92ee5df76985b024cd07
title: Prospect
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-prospect.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-prospect.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c6d6f9a77ad5f0c4d74627f822ef6f5526ba7ca29733d3c66bee1c2242828c3d
products:
  - Salesforce Platform
---
# Prospect

Represents a prospect. A prospect is an individual who has shared contact information, but isn't yet qualified.

## Version

Introduced in API version 63.0.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### Address

- **Type:** address
- **Properties:** Filter, Nillable
- **Description:** Street address of the prospect. Up to 255 characters are allowed.

### AnnualRevenue

- **Type:** currency
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** The prospect company's yearly revenue.

### City

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** City that's included in the prospect’s address.

### Company

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The prospect's company.

### ConvertedAccountId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort
- **Introduced:** API version 64.0
- **Description:** Object reference ID that points to the account into which the prospect converted.

This is a relationship field.
- **Relationship name:** ConvertedAccount
- **Relationship type:** relationship
- **Refers to:** [Account](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-account.html)

### ConvertedContactId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort
- **Introduced:** API version 64.0
- **Description:** Object reference ID that points to the contact into which the prospect converted.

This is a relationship field.
- **Relationship name:** ConvertedContact
- **Relationship type:** relationship
- **Refers to:** [Contact](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-contact.html)

### ConvertedDate

- **Type:** date
- **Properties:** Create, Filter, Group, Nillable, Sort
- **Description:** Date on which this prospect was converted.

### ConvertedLeadId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort
- **Description:** Object reference ID that points to the lead into which the prospect has been converted.

This is a relationship field.

This field is a relationship field.
- **Relationship name:** ConvertedLead
- **Relationship type:** relationship
- **Refers to:** [Lead](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-lead.html)

### ConvertedOpportunityId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort
- **Introduced:** API version 64.0
- **Description:** Object reference ID that points to the opportunity into which the prospect has been converted.

This is a relationship field.
- **Relationship name:** ConvertedOpportunity
- **Relationship type:** relationship
- **Refers to:** [Opportunity](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-opportunity.html)

### Country

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The Prospect's country.

### CountryCode

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update

### Description

- **Type:** textarea
- **Properties:** Create, Nillable, Update
- **Description:** The prospect’s description.

### Email

- **Type:** email
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The prospect's email address.

### FirstName

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The prospect’s first name. Up to 40 characters allowed.

### GenderIdentity

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The prospect’s self-identified experience of their gender, which does or doesn’t correspond to the prospect’s designated sex at birth.

### GeocodeAccuracy

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description:** Accuracy level of the geocode for the address. For details on geolocation compound fields, see .

### Industry

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** Primary business of the prospect’s company

### InformalName

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update

### IsConverted

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort
- **Description:** Indicates whether the prospect has been converted (`true`) or not (`false`). Label is **Converted**.
- **Default value:** false

### LastName

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** Required. The Last name of the prospect. Up to 80 characters are allowed.

### Latitude

- **Type:** double
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** Used with `Longitude` to specify the precise geolocation of an address. Acceptable values are numbers between –90 and 90 up to 15 decimal places. For details on geolocation compound fields, see .

### LeadSource

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The origin or source of the lead.

### Longitude

- **Type:** double
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** Used with `Latitude` to specify the precise geolocation of an address. Acceptable values are numbers between –180 and 180 up to 15 decimal places. For details on geolocation compound fields, see .

### MiddleName

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update

### Name

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** Concatenation of `FirstName`, `MiddleName`, `LastName`, and `Suffix` up to 203 characters, including whitespaces.

### NumberOfEmployees

- **Type:** int
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** Number of employees at the prospect's company. Label is **Employees**.

### Phone

- **Type:** phone
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The prospect's phone number.

### PostalCode

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** Postal code that's included in the prospect's address. Label is **Zip/Postal Code**.

### ProspectRecordName

- **Type:** string
- **Properties:** Filter, Group, idLookup, Sort
- **Introduced:** API version 63.0
- **Description:** The name of the prospect record used for managing prospects.

### ProspectStatus

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The status of the prospect.

The default value is `New`.
- **Possible values:**
  - **Contacted** — Contacted
  - **New** — New (default)
  - **Nurturing** — Nurturing
  - **Qualified** — Qualified
  - **Unqualified** — Unqualified
- **Default value:** New

### Salutation

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The prospect's preferred title.
- **Possible values:**
  - **Dr.** — Dr.
  - **Mr.** — Mr.
  - **Mrs.** — Mrs.
  - **Ms.** — Ms.
  - **Mx.** — Mx.
  - **Prof.** — Prof.

### State

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** State that's included in the prospect's address.

### StateCode

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update

### Street

- **Type:** textarea
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** Street number or name that's included in the prospect's address.

### Suffix

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update

### Title

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The prospect's business title, such as CFO or CEO. The maximum size is 128 characters. When converting a prospect to a person account, the conversion fails if the prospect Title field contains more than 80 characters.

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [ProspectChangeEvent](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-change-event.md): Introduced in API version 63.0.

