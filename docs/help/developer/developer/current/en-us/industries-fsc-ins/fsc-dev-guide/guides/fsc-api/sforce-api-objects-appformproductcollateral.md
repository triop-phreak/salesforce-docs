---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a2014af8390a1daab607dbf1c04970971464e7ed881802b71de91c055fecf33e
title: AppFormProductCollateral
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/sforce-api-objects-appformproductcollateral.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-objects-appformproductcollateral.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: cd93172ce67b726fbd788c2a35629e044924c891275e50684fcd029bc5afc9b1
products:
  - Financial Services
---

# AppFormProductCollateral

Represents a physical or financial asset that is pledged as collateral for an application form product. This object is available in API version 65.0 and later. Available with Digital Lending permission set.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### ApplicationFormProductId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort
- **Description**: The Application Form Product associated with the application form product collateral. For example, A product, such as a loan, that's applied for and secured by a pledged financial asset as collateral.

  This field is a relationship field.

- **Relationship Name**: ApplicationFormProduct
- **Relationship Type**: Master-detail
- **Refers To**: ApplicationFormProduct (the master object)

### CollateralAssetId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The financial or physical asset reference pledge as collateral.

  This field is a relationship field.

- **Relationship Name**: CollateralAsset
- **Refers To**: PartyFinancialAsset

### LastReferencedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: The timestamp for when the current user last viewed a record related to this record.

### LastViewedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: The timestamp for when the current user last viewed this record. If this value is null, it’s possible that this record was referenced (LastReferencedDate) and not viewed.

### PartyFinancialAssetId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The Party Financial Asset associated with the application form product collateral. For example, a party's financial asset that's pledged as collateral for a loan.

  This field is a relationship field.

- **Relationship Name**: PartyFinancialAsset
- **Refers To**: PartyFinancialAsset

### PartyFinancialAssetLienId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The lien for party financial asset that is created when the collateral is approved and the lender's legal claim is registered.

  This field is a relationship field.

- **Relationship Name**: PartyFinancialAssetLien
- **Refers To**: PartyFinancialAssetLien

### PledgedValue

- **Type**: currency
- **Properties**: Create, Filter, Nillable, Sort, Update
- **Description**: The value declared for the party financial asset that's intended to be used as collateral.

### Status

- **Type**: picklist
- **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description**: Specifies the current evaluation status of the application form product collateral to determine the party financial asset's eligibility as collateral.
- **Possible values**:

  - `Accepted`
  - `Declared`
  - `Rejected`
  - `Under Review`

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [AppFormProductCollateralChangeEvent](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-associated-objects-change-event.md)

  - : Change events are available for the object.

- [AppFormProductCollateralFeed](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-associated-objects-feed.md)

  - : Feed tracking is available for the object.

- [AppFormProductCollateralHistory](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-associated-objects-history.md)

  - : History is available for tracked fields of the object.

- [AppFormProductCollateralOwnerSharingRule](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-associated-objects-ownersharingrule.md)

  - : Sharing rules are available for the object.

- [AppFormProductCollateralShare](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-associated-objects-share.md)

  - : Sharing is available for the object.
