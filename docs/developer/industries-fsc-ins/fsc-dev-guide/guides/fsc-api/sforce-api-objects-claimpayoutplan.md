---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2e5c87a691ec2c187bf7e51ac7f856efeb734e7325108b611f4f71acc8bb19b5
title: ClaimPayoutPlan
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/sforce-api-objects-claimpayoutplan.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-objects-claimpayoutplan.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 94d7045c39a50fc98ad754fdf25dc0800454ad3ebb45150ff1a3db5ec500bdf9
products:
  - Financial Services
---

# ClaimPayoutPlan

Represents the payout plan details for a claim, such as payment frequency, duration, and payouts. This object is available in API version 56.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### ClaimId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort, Update
- **Description**: The claim associated with the claim payout plan.

  This field is a relationship field.

- **Relationship Name**: Claim
- **Relationship Type**: Lookup
- **Refers To**: Claim

### CurrencyIsoCode

- **Type**: picklist
- **Properties**: Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description**: If multiple currencies are enabled, this field contains the currency ISO code associated with the record.
- **Default value**: `USD`
- **Possible values**:

  - `AED`—UAE Dirham
  - `CAD`—Canadian Dollar
  - `GBP`—British Pound
  - `JPY`—Japanese Yen
  - `USD`—U.S. Dollar

### EndDate

- **Type**: date
- **Properties**: Create, Filter, Group, Sort, Update
- **Description**: The date the claim payout plan ends.

### LastReferencedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: The timestamp when the current user last accessed this record, a record related to this record, or a list view.

### LastViewedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: The timestamp when the current user last viewed this record or list view.

### Name

- **Type**: string
- **Properties**: Create, Filter, Group, idLookup, Sort, Update
- **Description**: Name of the claim payout plan.

### PaymentFrequency

- **Type**: picklist
- **Properties**: Create, Filter, Group, Restricted picklist, Sort, Update
- **Description**: Specifies the frequency of the payment if the coverage entails a recurring payout to the insured.
- **Possible values**:

  - `Bi-Weekly`
  - `Monthly`
  - `Weekly`
  - `Yearly`

### PlannedPaymentAmount

- **Type**: currency
- **Properties**: Create, Filter, Sort, Update
- **Description**: The amount paid to the party at each payout.

### PreviousClaimPayoutPlanId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The previous payout plan associated with the claim payout plan.

  This field is a relationship field.

- **Relationship Name**: PreviousClaimPayoutPlan
- **Relationship Type**: Lookup
- **Refers To**: ClaimPayoutPlan

### StartDate

- **Type**: date
- **Properties**: Create, Filter, Group, Sort, Update
- **Description**: The date the claim payout plan starts.

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [ClaimPayoutPlanChangeEvent](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-associated-objects-change-event.md)

  - : Change events are available for the object in API version 63.0 and later.

- [ClaimPayoutPlanFeed](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-associated-objects-feed.md)

  - : Feed tracking is available for the object.

- [ClaimPayoutPlanHistory](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-associated-objects-history.md)

  - : History is available for tracked fields of the object.
