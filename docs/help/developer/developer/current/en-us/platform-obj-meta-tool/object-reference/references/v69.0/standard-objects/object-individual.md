---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d44e64c61beef03d2d7a3fd21084b0f1b3c45c660c194324de898292a6a7577d
title: Individual
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-individual.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-individual.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a346b2a4f0ef3112f27986d20a296b85a95bc0689c1033cc227cbe28378559b4
products:
  - Salesforce Platform
---
# Individual

Represents a customer’s data privacy and protection preferences. Data privacy records based on the Individual object store your customers’ preferences. Data privacy records are associated with related leads, contacts, person accounts, and users.

## Version

Introduced in API version 42.0.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `merge()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules
- - This object is available if Data Protection and Privacy is enabled.

## Fields

### BirthDate

- **Type:** date
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The customer’s birthdate.

### CanStorePiiElsewhere

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Description:** Indication that you can store the customer’s personally identifiable information (PII) outside of their legislation area. For example, you could store an EU citizen’s PII data in the US.
- **Default value:** false

### ChildrenCount

- **Type:** int
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 45.0
- **Description:** The number of children the customer has.

### ConsumerCreditScore

- **Type:** int
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 46.0
- **Description:** The person's credit score (for example, 740).

### ConsumerCreditScoreProviderName

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 46.0
- **Description:** The name of the company that provided the credit score.

### ConvictionsCount

- **Type:** int
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 45.0
- **Description:** The number of convictions for the customer.

### DeathDate

- **Type:** date
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 45.0
- **Description:** The customer’s death date.

### FirstName

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The customer’s first name. Maximum size is 40 characters.

### GlobalPartyId

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 43.0

### HasOptedOutGeoTracking

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Description:** Preference to not track geolocation on mobile devices.
- **Default value:** false

### HasOptedOutProcessing

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Description:** Preference to not process personal data, which can include collecting, storing, and sharing personal data.
- **Default value:** false

### HasOptedOutProfiling

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Description:** Preference to not process data for predicting personal attributes, such as interests, behavior, and location.
- **Default value:** false

### HasOptedOutSolicit

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Description:** Preference to not solicit products and services.
- **Default value:** false

### HasOptedOutTracking

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Description:** Preference to not track customer web activity and whether the customer opens email sent through Salesforce.
- **Default value:** false

### HasPrivacyHold

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Introduced:** API version 57.0
- **Description:** Indicates the Privacy Hold status.
- **Default value:** false

### IndividualsAge

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** Indicates whether the customer is considered to be a minor.

### InfluencerRating

- **Type:** int
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 46.0
- **Description:** A measure of the person's influence, irrespective of how we do business with them.

### InformalName

- **Type:** string
- **Properties:** Create, Nillable, Update

### IsHomeOwner

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Introduced:** API version 45.0
- **Description:** Indicates whether the customer owns a home.
- **Default value:** false

### LastName

- **Type:** string
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** Required. The customer’s last name. Maximum size is 80 characters.

### MasterRecordId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 45.0
- **Description:** If this object was deleted as the result of a merge, this field contains the ID of the record that was kept. If this object was deleted for any other reason, or hasn’t been deleted, the value is `null`.

This is a relationship field.
- **Relationship name:** MasterRecord
- **Relationship type:** relationship
- **Refers to:** [Individual](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-individual.html)

### MiddleName

- **Type:** string
- **Properties:** Create, Nillable, Update

### MilitaryService

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 45.0
- **Description:** Indicates whether the customer has served in the military.

### Name

- **Type:** string
- **Properties:** Filter, Group, Sort
- **Description:** Concatenation of `FirstName` and `LastName`. Maximum size is 203 characters, including whitespaces.

### Occupation

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 45.0
- **Description:** The customer’s occupation. Maximum size is 150 characters.

### PartyType

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Introduced:** API version 46.0

### Salutation

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The title for addressing the customer, such as Dr. or Mrs.

### SendIndividualData

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Description:** Preference to export personal data for delivery to the customer.
- **Default value:** false

### ShouldForget

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Description:** Preference to delete records and personal data related to this customer.
- **Default value:** false

### Suffix

- **Type:** string
- **Properties:** Create, Nillable, Update

### Website

- **Type:** url
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 45.0
- **Description:** The URL for the customer’s website.

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [IndividualChangeEvent](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-change-event.md): Introduced in API version 47.0.

- [IndividualHistory](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-individualhistory.md)

- [IndividualShare](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-individualshare.md)

