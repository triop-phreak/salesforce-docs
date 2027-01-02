---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8c8b749b3b099de7037c5668f3f7ec460dbafc9f1ad16cc2e145d10aa65e4fb1
title: Contract
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-contract.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-contract.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 22b07ec901bf93ac4710271c166e9e893226798d79447e767268338703b1c70b
products:
  - Salesforce Platform
---

# Contract

Represents a contract (a business agreement) associated with an Account.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### AccountId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** Required. ID of the Account associated with this contract.

This field is a relationship field.
- **Relationship name:** Account
- **Relationship type:** relationship
- **Refers to:** [Account](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-account.html)

### ActivatedById

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort, Update
- **Description:** ID of the User who activated this contract.

This field is a relationship field.
- **Relationship name:** ActivatedBy
- **Relationship type:** relationship
- **Refers to:** [User](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-user.html)

### ActivatedDate

- **Type:** datetime
- **Properties:** Filter, Nillable, Sort, Update
- **Description:** Date and time when this contract was activated.

### ActivityMetricId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** When Einstein Activity Capture with Activity Metrics is enabled, the ID of the related activity metric.

This field is a relationship field.
- **Relationship name:** ActivityMetric
- **Relationship type:** relationship
- **Refers to:** [ActivityMetric](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-activitymetric.html)

### ActivityMetricRollupId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** When Einstein Activity Capture with Activity Metrics is enabled, the ID of the related activity metric rollup.

This field is a relationship field.
- **Relationship name:** ActivityMetricRollup
- **Relationship type:** relationship
- **Refers to:** ActivityMetricRollup

### AggregationStrategy

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Introduced:** API version 64.0
- **Description:** The aggregation strategy when creating a pricing contract.

Valid value is `Cumulative`. This field is available with Revenue Cloud in API version 64.0 and later.

### AmendedContractId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 54.0
- **Relationship name:** AmendedContract
- **Relationship type:** relationship
- **Refers to:** [Contract](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-contract.html)

### AutoRenewCode

- **Type:** picklist
- **Properties:** Create, Filter, Group, Restricted picklist, Sort, Update

### BalanceDue

- **Type:** currency
- **Properties:** Filter, Sort

### BankAccountName

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update

### BankAccountType

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update

### BankAddress

- **Type:** address
- **Properties:** Filter, Nillable

### BankBranchCode

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update

### BankCity

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update

### BankCode

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update

### BankCountry

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update

### BankCountryCode

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update

### BankGeocodeAccuracy

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update

### BankLatitude

- **Type:** double
- **Properties:** Create, Filter, Nillable, Sort, Update

### BankLongitude

- **Type:** double
- **Properties:** Create, Filter, Nillable, Sort, Update

### BankName

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update

### BankPostalCode

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update

### BankReferenceNumber

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update

### BankState

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update

### BankStateCode

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update

### BankStreet

- **Type:** textarea
- **Properties:** Create, Filter, Group, Nillable, Sort, Update

### BillingAddress

- **Type:** address
- **Properties:** Filter, Nillable
- **Description:** The compound form of the billing address. Read-only. See Address Compound Fields for details on compound address fields.

### BillingCity

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** Details for the billing address. The maximum size is 40 characters.

### BillingCompany

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update

### BillingCountry

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** Details for the billing address of this account. The maximum size is 80 characters.

### BillingCountryCode

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The ISO country code for the contract's billing address.

### BillingEmail

- **Type:** email
- **Properties:** Create, Filter, Group, Nillable, Sort, Update

### BillingFax

- **Type:** phone
- **Properties:** Create, Filter, Group, Nillable, Sort, Update

### BillingFirstName

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update

### BillingGeocodeAccuracy

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description:** The accuracy of the geocode for the billing address.
- **Possible values:**
  - **Address** — Address
  - **Block** — Block
  - **City** — City
  - **County** — County
  - **ExtendedZip** — ExtendedZip
  - **NearAddress** — NearAddress
  - **Neighborhood** — Neighborhood
  - **State** — State
  - **Street** — Street
  - **Unknown** — Unknown
  - **Zip** — Zip

### BillingInformalName

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update

### BillingLanguage

- **Type:** picklist
- **Properties:** Create, Filter, Group, Restricted picklist, Sort, Update

### BillingLastName

- **Type:** string
- **Properties:** Create, Filter, Group, Sort, Update

### BillingLatitude

- **Type:** double
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** Used with `BillingLongitude` to specify the precise geolocation of a billing address. Acceptable values are numbers between –90 and 90 with up to 15 decimal places.

### BillingLongitude

- **Type:** double
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** Used with `BillingLatitude` to specify the precise geolocation of a billing address. Acceptable values are numbers between –180 and 180 with up to 15 decimal places.

### BillingMiddleName

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update

### BillingName

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort

### BillingPhone

- **Type:** phone
- **Properties:** Create, Filter, Group, Nillable, Sort, Update

### BillingPostalCode

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** Details for the billing address of this account. The maximum size is 20 characters.

### BillingSalutation

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Sort, Update

### BillingState

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** Details for the billing address. The maximum size is 80 characters.

### BillingStateCode

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The ISO state code for the contract's billing address.

### BillingStreet

- **Type:** textarea
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** Street address for the billing address.

### BillingSuffix

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update

### CompanySignedDate

- **Type:** date
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The date your organization signed the contract.

### CompanySignedId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** ID of the user who signed the contract.

This field is a relationship field.
- **Relationship name:** CompanySigned
- **Relationship type:** relationship
- **Refers to:** [User](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-user.html)

### ContractDocVersionCount

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 54.0

### ContractDocumentVersionId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 54.0
- **Relationship name:** ContractDocumentVersion
- **Relationship type:** relationship
- **Refers to:** ContractDocumentVersion

### ContractNumber

- **Type:** string
- **Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description:** Number of the contract.

### ContractTerm

- **Type:** int
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** Number of months that the contract is valid.

### ContractType

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 56.0

### CreditCardExpirationDate

- **Type:** date
- **Properties:** Create, Filter, Group, Nillable, Sort, Update

### CreditCardType

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update

### CustomerExpirationNotice

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update

### CustomerSignedDate

- **Type:** date
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The date when the customer signed the contract.

### CustomerSignedId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** ID of the Contact who signed this contract.

This field is a relationship field.
- **Relationship name:** CustomerSigned
- **Relationship type:** relationship
- **Refers to:** [Contact](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-contact.html)

### CustomerSignedTitle

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** Title of the customer who signed the contract.

### Description

- **Type:** textarea
- **Properties:** Create, Nillable, Update
- **Description:** Description of the contract.

### EndDate

- **Type:** date
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** Read-only. Calculated end date of the contract. This value is calculated by adding the `ContractTerm` to the `StartDate`. If the **Auto-calculate Contract End Date** setting is disabled, the contract end date is editable.

### ExternalContractReference

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 54.0

### HasContractCotermination

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Introduced:** API version 65.0
- **Description:** Indicates whether the contract can be coterminated (`true`) or not (`false`).

The default value is `false`. This field is available with Revenue Cloud in API version 65.0 and later.
- **Default value:** false

### HasPurchaseRule

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Default value:** false

### InvoiceDispatchMethod

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update

### IsAssociatedWithClm

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Introduced:** API version 56.0
- **Default value:** false

### IsAutoRenewEnabled

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Introduced:** API version 69.0
- **Default value:** false

### IsDunningSuppressed

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Default value:** false

### IsPricingContract

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Introduced:** API version 63.0
- **Description:** Indicates whether the contract has related contract item prices (`true`) or if there are no contract item prices for the contract (`false`). This field is available with Revenue Cloud in API version 63.0 and later.
- **Default value:** false

### IsRenewalProcessEnabled

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Introduced:** API version 54.0
- **Default value:** false

### IsStandard

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Introduced:** API version 54.0
- **Default value:** false

### LastActivityDate

- **Type:** date
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** Value is the most recent:

- The due date of the most recent event is logged against the record.
- The due date of the most recently closed task associated with the record.

### LastApprovedDate

- **Type:** datetime
- **Properties:** Filter, Nillable, Sort
- **Description:** Last date the contract was approved.

### LastDunningDate

- **Type:** datetime
- **Properties:** Filter, Nillable, Sort, Update

### LifetimeValue

- **Type:** currency
- **Properties:** Filter, Sort

### LocaleCode

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Introduced:** API version 54.0

### Name

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The name of the Contract.

### NameOnCreditCard

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update

### NeedsDeprovision

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort, Update
- **Introduced:** API version 10.0
- **Default value:** false

### OfferExpirationDate

- **Type:** date
- **Properties:** Create, Filter, Group, Nillable, Sort, Update

### OrderPrebillDays

- **Type:** int
- **Properties:** Create, Filter, Group, Sort, Update

### OwnerExpirationNotice

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description:** Number of days ahead of the contract end date (15, 30, 45, 60, 90, and 120). Used to notify the owner in advance that the contract is ending.

### ParentContractId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 54.0
- **Relationship name:** ParentContract
- **Relationship type:** relationship
- **Refers to:** [Contract](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-contract.html)

### PaymentTerm

- **Type:** picklist
- **Properties:** Create, Filter, Group, Restricted picklist, Sort, Update

### PaymentType

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update

### PreviousContractId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 54.0
- **Relationship name:** PreviousContract
- **Relationship type:** relationship
- **Refers to:** [Contract](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-contract.html)

### Pricebook2Id

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 2.0
- **Description:** ID of the pricebook, if any, associated with this contract.
- **Relationship name:** Pricebook2
- **Relationship type:** relationship
- **Refers to:** [Pricebook2](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-pricebook2.html)

### PricingSource

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Introduced:** API version 60.0
- **Description:** Source of the pricing for the contract.
- **Possible values:**
  - **LastTransaction** — LastTransaction
  - **PriceBookListPrice** — PriceBookListPrice — Price Book or List Price

### ProgramId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 68.0
- **Relationship name:** Program
- **Relationship type:** relationship
- **Refers to:** Program

### RampUpliftType

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Introduced:** API version 68.0

### RenewalDays

- **Type:** int
- **Properties:** Create, Filter, Group, Nillable, Sort, Update

### RenewalNotificationDate

- **Type:** date
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 54.0

### RenewalNotificationTerm

- **Type:** int
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 54.0

### RenewalNotificationTermUnit

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Introduced:** API version 54.0

### RenewalObjectName

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Introduced:** API version 54.0

### RenewalStatus

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Introduced:** API version 69.0
- **Description:** Specifies the status of the contract renewal.
- **Possible values:**
  - **InProgress** — In Progress
  - **Renewed** — Renewed
  - **Extended** — Extended
  - **AutoRenewed** — Auto-Renewed

### RenewalTerm

- **Type:** int
- **Properties:** Create, Filter, Group, Nillable, Sort, Update

### RenewalTerm2

- **Type:** double
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Introduced:** API version 58.0
- **Description:** The default subscription term for renewals. For example, if the Renewal Term Unit is months and you want a 6-month term, set the Renewal Term to 6.

### RenewalTermUnit

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Introduced:** API version 58.0
- **Description:** The unit of time for a subscription term.
- **Possible values:**
  - **Annual** — Annual — UI label is **Years**
  - **Months** — Months
  - **Quarterly** — Quarterly — Available in API version 61.0 and later.
  - **Semi-Annual** — Semi-Annual — Available in API version 61.0 and later.

### Salesrep1Id

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Relationship name:** Salesrep1
- **Relationship type:** relationship
- **Refers to:** [User](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-user.html)

### Salesrep1Percent

- **Type:** percent
- **Properties:** Create, Filter, Nillable, Sort, Update

### Salesrep2Id

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Relationship name:** Salesrep2
- **Relationship type:** relationship
- **Refers to:** [User](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-user.html)

### Salesrep2Percent

- **Type:** percent
- **Properties:** Create, Filter, Nillable, Sort, Update

### Salesrep3Id

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Relationship name:** Salesrep3
- **Relationship type:** relationship
- **Refers to:** [User](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-user.html)

### Salesrep3Percent

- **Type:** percent
- **Properties:** Create, Filter, Nillable, Sort, Update

### ShippingAddress

- **Type:** address
- **Properties:** Filter, Nillable
- **Description:** The compound form of the shipping address. Read-only. See Address Compound Fields for details on compound address fields.

### ShippingCity

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** Details of the shipping address. City maximum size is 40 characters.

### ShippingCountry

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** Details of the shipping address. Country maximum size is 80 characters.

### ShippingCountryCode

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The ISO country code for the contract's shipping address.

### ShippingGeocodeAccuracy

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Introduced:** API version 60.0
- **Description:** The accuracy of the geocode for the shipping address.
- **Possible values:**
  - **Address** — Address
  - **Block** — Block
  - **City** — City
  - **County** — County
  - **ExtendedZip** — ExtendedZip
  - **NearAddress** — NearAddress
  - **Neighborhood** — Neighborhood
  - **State** — State
  - **Street** — Street
  - **Unknown** — Unknown
  - **Zip** — Zip

### ShippingLatitude

- **Type:** double
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** Used with `ShippingLongitude` to specify the precise geolocation of a shipping address. Acceptable values are numbers between –90 and 90 with up to 15 decimal places.

### ShippingLongitude

- **Type:** double
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** Used with `ShippingLatitude` to specify the precise geolocation of an address. Acceptable values are numbers between –180 and 180 with up to 15 decimal places.

### ShippingPostalCode

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** Details of the shipping address. The postal code maximum size is 20 characters.

### ShippingState

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** Details of the shipping address. The maximum size for the state is 80 characters.

### ShippingStateCode

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The ISO state code for the contract's shipping address.

### ShippingStreet

- **Type:** textarea
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The street address of the shipping address. The maximum size is 255 characters.

### SourceOpportunityId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 54.0
- **Relationship name:** SourceOpportunity
- **Relationship type:** relationship
- **Refers to:** [Opportunity](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-opportunity.html)

### SourceOrderId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 54.0
- **Relationship name:** SourceOrder
- **Relationship type:** relationship
- **Refers to:** [Order](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-order.html)

### SourceQuoteId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 54.0
- **Description:** ID of the source quote associated with this contract. This field is available with Revenue Cloud in API version 64.0 and later.

This field is a relationship field.
- **Relationship name:** SourceQuote
- **Relationship type:** relationship
- **Refers to:** [Quote](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-quote.html)

### SpecialTerms

- **Type:** textarea
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** Special terms that apply to the contract.

### StartDate

- **Type:** date
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** Start date for this contract. The label is **Contract Start Date**.

### Status

- **Type:** picklist
- **Properties:** Create, Defaulted on create, Filter, Group, Restricted picklist, Sort, Update
- **Introduced:** API version 60.0
- **Description:** The picklist of values that indicate order status. Each value is within one of two status categories defined in `StatusCode`. For example, the status picklist may contain: Ready to Ship, Shipped, Received as values within the Activated `StatusCode`.
- **Possible values:**
  - **Activated** — Activated
  - **Draft** — Draft
  - **In Approval Process** — In Approval Process

### StatusCode

- **Type:** picklist
- **Properties:** Filter, Group, Restricted picklist, Sort
- **Introduced:** API version 60.0
- **Description:** The status category for the contract. A contract can be Draft, InApproval, or Activated. Label is **Status Category**.
- **Possible values:**
  - **Activated** — Activated
  - **Draft** — Draft
  - **InApproval** — InApproval

### TaxExemptionCode

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update

### TerminationDateTime

- **Type:** datetime
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Introduced:** API version 54.0

### TerminationReason

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 54.0

### TerminationType

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 54.0

### TotalBilled

- **Type:** currency
- **Properties:** Filter, Sort

### TotalCredit

- **Type:** currency
- **Properties:** Filter, Sort

### TotalPaid

- **Type:** currency
- **Properties:** Filter, Nillable, Sort

### TotalWriteoff

- **Type:** currency
- **Properties:** Filter, Sort

### UnitPriceUplift

- **Type:** percent
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Introduced:** API version 64.0
- **Description:** Indicates the percentage increase of a line item’s unit price. This field is available with Revenue Cloud in API version 64.0 and later.

## Usage

The Contract object represents a business agreement.

The `Status` field specifies the current state of a contract. Status strings (defined in the ContractStatus object) represent its current state (`Draft`, `InApproval`, or `Activated`).

Client applications must initially create a Contract in a non-Activated state. Client applications can subsequently activate a Contract by updating it and setting the value in its `Status` field to `Activated`; however, the `Status` field is the only field you can update when activating the Contract.

After a Contract has been activated, your client application can't change its status; however, before activation, your client application can change the status value from `Draft` to `InApproval` via the API. Also, your client application can delete contracts whose status is `Draft` or `InApproval` but not when a contract status is `Activated`.

Client applications can use the API to create, update, delete, and query any Attachment associated with a contract.

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [AccountChangeEvent](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-change-event.md): Introduced in API version 46.0.

- [ContractFeed](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-feed.md): Introduced in API version 18.0.

- [ContractHistory](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-history.md)

