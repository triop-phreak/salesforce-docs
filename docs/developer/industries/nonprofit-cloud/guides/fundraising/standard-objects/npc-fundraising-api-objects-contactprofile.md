---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4e652d3b288b33868d1792a2fe26f4135c684ebd5929b301aa08ece193a1658c
title: ContactProfile
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/nonprofit-cloud/guides/fundraising/standard-objects/npc-fundraising-api-objects-contactprofile.md
canonical_url: https://developer.salesforce.com/docs/industries/nonprofit-cloud/guide/npc-fundraising-api-objects-contactprofile.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 874f80faecccad5b48e11bff4992ee5e88e29e3e4a4488b8208a36d6f7f6c7b2
products:
  - Nonprofit
---

# ContactProfile

Represents information about an individual, such as their ethnicity, citizenship, birth place, race, and so on. The Fundraising fields on this object are available in API version 59.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### AssetLiquidationValue

- **Type**: currency
- **Properties**: Create, Filter, Nillable, Sort, Update
- **Description**: The value of assets that can be liquidated within 90 days.

### BusinessOwnershipValue

- **Type**: currency
- **Properties**: Create, Filter, Nillable, Sort, Update
- **Description**: The value of private businesses the contact owns.

### Income

- **Type**: currency
- **Properties**: Create, Filter, Nillable, Sort, Update
- **Description**: The annual income amount of the contact.

### Location

- **Type**: string
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The location where the contact currently resides.

### OtherAssetsValue

- **Type**: currency
- **Properties**: Create, Filter, Nillable, Sort, Update
- **Description**: The value of the contact's assets that aren't covered by other ways of measuring net worth.

### OtherNonprofitGiftAmount

- **Type**: currency
- **Properties**: Create, Filter, Nillable, Sort, Update
- **Description**: The amount of donations the contact has given to other nonprofits.

### OtherNonprofitGiftCount

- **Type**: int
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The number of donations the contact has given to other nonprofits.

### RealEstateValue

- **Type**: currency
- **Properties**: Create, Filter, Nillable, Sort, Update
- **Description**: The value of real estate the contact owns.

### RecurringDonorType

- **Type**: picklist
- **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description**: Specifies the type of recurring donor.
- **Possible values**:

  - `Active`
  - `Former`
  - `Lapsed`

### RetirementSavingsAmount

- **Type**: currency
- **Properties**: Create, Filter, Nillable, Sort, Update
- **Description**: The amount of the contact's retirement savings.

### StockValue

- **Type**: currency
- **Properties**: Create, Filter, Nillable, Sort, Update
- **Description**: The value of public stock the contact owns.

### Website

- **Type**: url
- **Properties**: Create, Filter, Nillable, Sort, Update
- **Description**: A website that's associated with the contact.

For more information, see [ContactProfile in Education Cloud](https://developer.salesforce.com/docs/atlas.en-us.edu_cloud_dev_guide.meta/edu_cloud_dev_guide/sforce_api_objects_contactprofile.htm).
