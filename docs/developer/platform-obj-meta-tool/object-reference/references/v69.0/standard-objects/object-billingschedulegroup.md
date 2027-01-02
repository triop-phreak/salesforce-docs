---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9cb984fd426214069f60f9c805b4520a475637e981852995c4117fc9f4bf2ee0
title: BillingScheduleGroup
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-billingschedulegroup.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-billingschedulegroup.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2635f23c092b8bf9bae9f2070317749ab0e1bfd7b654d904a37762fdde1e4198
products:
  - Salesforce Platform
---

# BillingScheduleGroup

Represents a consolidated view of all billing schedules related to the order items generated from one asset, including new orders and amendment orders.

When an order is created, a billing schedule is generated for each order item. The billing schedule group summarizes fields from each billing schedule. For example, it summarizes financial fields such as Total Billed Amount and Total Pending Amount and billing fields such as Billing Day of Month and Billing Term.

The billing schedule group includes schedules generated from a new order item and schedules generated from amendment order items. The billing schedule group shows users the summarized financial data that includes any changes, such as new orders or amendments, made to the asset.

## Version

Introduced in API version 55.0.

## Supported Calls

`describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `update()`

## Special Access Rules
- This object is available with Subscription Management, Commerce Subscriptions, and Billing (Revenue Cloud). If your org has both Subscription Management and Commerce Subscriptions, then Subscription Management takes precedence.
- For information about this object that's available with Billing (Revenue Cloud), including its special access rules, see the [Revenue Cloud Developer Guide](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-billingschedulegroup.md).

## Fields

### AnchorProdtBillingSchdGrpId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort
- **Introduced:** API version 62.0
- **Relationship name:** AnchorProdtBillingSchdGrp
- **Relationship type:** relationship
- **Refers to:** [BillingScheduleGroup](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-billingschedulegroup.html)

### BillDayOfMonth

- **Type:** int
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The Billing Day of Month for the billing schedules that comprise the billing schedule group.

Subscription Management uses the order item's billing day of month to calculate the order item’s next billing date, which the billing schedule then inherits. For example, an order item can be billed on the first day of the month.

### BillToContactId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 55.0
- **Description:** The contact related to the billing schedule group.

﻿This field can’t be modified when related billing schedules are in processing.

This field is a relationship field.
- **Relationship name:** BillToContact
- **Relationship type:** relationship
- **Refers to:** [Contact](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-contact.html)

### BillingAccountId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** The Salesforce account for the billing schedule group.

This field is a relationship field.
- **Relationship name:** BillingAccount
- **Relationship type:** relationship
- **Refers to:** [Account](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-account.html)

### BillingAddress

- **Type:** address
- **Properties:** Filter, Nillable
- **Introduced:** API version 54.0
- **Description:** The compound form of the billing address. Read-only. See [Address Compound Fields](https://developer.salesforce.com/docs/atlas.en-us.api.meta/api/compound_fields_address.htm) for details on compound address fields.

### BillingArrangementId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 66.0
- **Relationship name:** BillingArrangement
- **Relationship type:** relationship
- **Refers to:** BillingArrangement

### BillingCity

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** Details for the billing address of this billing schedule group. Maximum size is 40 characters.

### BillingCountry

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** Details for the billing address of this billing schedule group. Maximum size is 80 characters.

### BillingCountryCode

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update

### BillingGeocodeAccuracy

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description:** Accuracy level of the geocode for the billing address. See [Compound Field Considerations and Limitations](https://developer.salesforce.com/docs/atlas.en-us.api.meta/api/compound_fields_limitations.htm#compound_fields_limitations) for details on geolocation compound fields.

### BillingLatitude

- **Type:** double
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** Used with BillingLongitude to specify the precise geolocation of a billing address. Acceptable values are numbers between –90 and 90 with up to 15 decimal places. See [Compound Field Considerations and Limitations](https://developer.salesforce.com/docs/atlas.en-us.api.meta/api/compound_fields_limitations.htm#compound_fields_limitations) for details on geolocation compound fields.

### BillingLongitude

- **Type:** double
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** Used with BillingLatitude to specify the precise geolocation of a billing address. Acceptable values are numbers between –180 and 180 with up to 15 decimal places. See [Compound Field Considerations and Limitations](https://developer.salesforce.com/docs/atlas.en-us.api.meta/api/compound_fields_limitations.htm#compound_fields_limitations) for details on geolocation compound fields.

### BillingMethod

- **Type:** picklist
- **Properties:** Create, Filter, Group, Restricted picklist, Sort
- **Description:** Shows the type of billing used for the source item.
- **Possible values:**
  - **Evergreen** — Evergreen
  - **OrderAmount** — OrderAmount

### BillingPostalCode

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** Details for the billing address of this billing schedule group. Maximum size is 20 characters.

### BillingResumptionDate

- **Type:** date
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 63.0

### BillingScheduleGroupNumber

- **Type:** string
- **Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description:** System-generated reference number for the billing schedule group.

### BillingStartMonth

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Introduced:** API version 58.0
- **Description:** Read-only field used with annual billing. The field shows the numbers from 1 to 12, which indicate the month when billing begins for an annual subscription. For example, if billing starts in January, the value is 1; if billing starts in June, the value is 6.

### BillingState

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** Details for the billing address of this billing schedule group. Maximum size is 80 characters.

### BillingStateCode

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update

### BillingStreet

- **Type:** textarea
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** Street address for the billing address of this billing schedule group.

### BillingSuspensionDate

- **Type:** date
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 63.0

### BillingTerm

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** Used with `BillingTermUnit` to define a billing cycle. For example, bill every 20 days or every two months. In this example, the `BillingTerm` is `20` and the `BillingTermUnit` is `days`

### BillingTermUnit

- **Type:** picklist
- **Properties:** Create, Filter, Group, Restricted picklist, Sort
- **Description:** The frequency with which the billing schedule is invoiced.

Used with `BillingTermUnit` to define a billing cycle.
- **Possible values:**
  - **Day** — Day
  - **Month** — Month
  - **OneTime** — OneTime
  - **Quarter** — Quarter
  - **Semi-Annual** — Semi-Annual
  - **Year** — Year

### BillingTreatmentId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 61.0
- **Relationship name:** BillingTreatment
- **Relationship type:** relationship
- **Refers to:** [BillingTreatment](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-billingtreatment.html)

### BillingType

- **Type:** picklist
- **Properties:** Create, Filter, Group, Restricted picklist, Sort
- **Description:** Inherited from the shared value of each billing schedule in the billing schedule group. Defines when Subscription Management bills a product or service relative to when it’s provided to the customer. Advance billing invoices a product or service before you provide it, while arrears billing invoices a product or service after you provide it. Subscription Management evaluates the billing type when it calculates an order's next billing date.
- **Possible values:**
  - **Advance** — Advance — If the billing schedule is billed in advance, Subscription Management evaluates the order’s billing day of month to choose the nearest date on or before the order product’s start date. For example, if a monthly order product’s start date is January 1, and the order’s billing day of month is 15, the next billing date is December 15.
  - **Arrears** — Arrears — If the billing schedule is billed in arrears, Subscription Management evaluates the order’s billing day of month to choose the nearest date after the order product’s start date. For example, if a monthly order product’s start date is January 1 and the order’s billing day of month is 15, the order product’s next billing date is January 15.

### BindingInstanceId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 62.0
- **Relationship name:** BindingInstance
- **Relationship type:** polymorphic
- **Refers to:** [Account](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-account.html), [Asset](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-asset.html), BindingObjectCustomExt, [Contract](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-contract.html), CustomEntityDefinition

### CancellationDate

- **Type:** date
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The date that a cancellation was made against the billing schedule. Subscription Management doesn't invoice billing schedules past their cancellation date.

### ChargeType

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Introduced:** API version 65.0

### Controller

- **Type:** picklist
- **Properties:** Filter, Group, Restricted picklist, Sort
- **Introduced:** API version 55.0
- **Description:** During the invoicing process, this field determines which date is used when the billing schedule group and billing schedule have a related field with conflicting values.

For example, when `Controller` has a value of `BillingScheduleGroup`, if the billing schedule's billing day of month is 5 while the billing schedule group's billing day of month is 10, the invoice is sent on the 10th day of the month.
- **Possible values:**
  - **BillingScheduleGroup** — BillingScheduleGroup — The date on the billing schedule group controls.

### EffectiveNextBillingDate

- **Type:** date
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 55.0
- **Description:** The earliest `NextBillingDate` from all billing schedules in the billing schedule group. This field is a reference field that isn't used for any features or calculations.

This field is a calculated field.

### EndDate

- **Type:** date
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The latest end date from all billing schedules in the billing schedule group.

### ExternalBindingInstance

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 63.0

### ExternalRefRecordIdentifier

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 64.0

### LegalEntityId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 61.0
- **Relationship name:** LegalEntity
- **Relationship type:** relationship
- **Refers to:** [LegalEntity](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-legalentity.html)

### NextBillingDateOverride

- **Type:** date
- **Properties:** Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 63.0

### PaymentTermId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 55.0
- **Description:** The ID of the payment term used in this billing schedule group.

﻿This field can’t be modified when related billing schedules are in processing.

This field is a relationship field.
- **Relationship name:** PaymentTerm
- **Relationship type:** relationship
- **Refers to:** [PaymentTerm](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-paymentterm.html)

### PeriodBoundary

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Description:** Inherited from the order item's parent quote line item or sales transaction item. The period boundary helps determine the start and end date of the billing periods.
- **Possible values:**
  - **AlignToCalendar** — AlignToCalendar — the period starts on the first day of the term unit; for example, the first day of the month.
  - **Anniversary** — Anniversary — The start date determines the boundary. For example, if a monthly subscription starts on September 13, the subscription starts on the 13th day of each month.
  - **DayOfPeriod** — DayOfPeriod — the period starts on the day indicated by `PeriodBoundaryDay`.
  - **EndOfPeriod** — EndOfPeriod — the period starts on the last day of the pricing term unit.

### Product2Id

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort
- **Description:** The ID of the product for the order item represented by each billing schedule in the billing schedule group.

This field is a relationship field.
- **Relationship name:** Product2
- **Relationship type:** relationship
- **Refers to:** [Product2](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-product2.html)

### ProductName

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort
- **Introduced:** API version 54.0
- **Description:** The name of the product for the order item represented by each billing schedule in the billing schedule group.

### ProrationPolicyId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** Refers to the proration policy that applies to this billing schedule group. The proration policy defines how time periods are calculated for subscription orders. For example, whether partial periods are allowed.

Inherited from the shared proration policy for each billing schedule in the billing schedule group.

This field is a relationship field.
- **Relationship name:** ProrationPolicy
- **Relationship type:** relationship
- **Refers to:** [ProrationPolicy](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-prorationpolicy.html)

### ReferenceEntityId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The asset used to create the billing schedules in the billing schedule group.

This field is a relationship field.
- **Relationship name:** ReferenceEntity
- **Relationship type:** relationship
- **Refers to:** [Asset](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-asset.html)

### ReferenceRecordId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 64.0
- **Relationship name:** ReferenceRecord
- **Relationship type:** polymorphic
- **Refers to:** [Asset](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-asset.html), InsurancePolicy

### SavedPaymentMethodId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 63.0
- **Relationship name:** SavedPaymentMethod
- **Relationship type:** relationship
- **Refers to:** [SavedPaymentMethod](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-savedpaymentmethod.html)

### ShipFromAddress

- **Type:** address
- **Properties:** Filter, Nillable
- **Introduced:** API version 64.0

### ShipFromCity

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update

### ShipFromCountry

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update

### ShipFromCountryCode

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update

### ShipFromGeocodeAccuracy

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update

### ShipFromLatitude

- **Type:** double
- **Properties:** Create, Filter, Nillable, Sort, Update

### ShipFromLongitude

- **Type:** double
- **Properties:** Create, Filter, Nillable, Sort, Update

### ShipFromPostalCode

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update

### ShipFromState

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update

### ShipFromStateCode

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update

### ShipFromStreet

- **Type:** textarea
- **Properties:** Create, Filter, Group, Nillable, Sort, Update

### ShippingAddress

- **Type:** address
- **Properties:** Filter, Nillable
- **Introduced:** API version 54.0
- **Description:** The compound form of the shipping address. Read-only. See [Address Compound Fields](https://developer.salesforce.com/docs/atlas.en-us.api.meta/api/compound_fields_address.htm) for details on compound address fields.

### ShippingCity

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** Details for the shipping address for this billing schedule group. City maximum size is 40 characters

### ShippingCountry

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** Details for the shipping address for this billing schedule group. Country maximum size is 80 characters.

### ShippingCountryCode

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update

### ShippingGeocodeAccuracy

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description:** Accuracy level of the geocode for the shipping address. See [Compound Field Considerations and Limitations](https://developer.salesforce.com/docs/atlas.en-us.api.meta/api/compound_fields_limitations.htm#compound_fields_limitations) for details on geolocation compound fields.

### ShippingLatitude

- **Type:** double
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** Used with ShippingLongitude to specify the precise geolocation of a shipping address. Acceptable values are numbers between –90 and 90 with up to 15 decimal places. See [Compound Field Considerations and Limitations](https://developer.salesforce.com/docs/atlas.en-us.api.meta/api/compound_fields_limitations.htm#compound_fields_limitations) for details on geolocation compound fields.

### ShippingLongitude

- **Type:** double
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** Used with ShippingLatitude to specify the precise geolocation of an address. Acceptable values are numbers between –180 and 180 with up to 15 decimal places. See [Compound Field Considerations and Limitations](https://developer.salesforce.com/docs/atlas.en-us.api.meta/api/compound_fields_limitations.htm#compound_fields_limitations) for details on geolocation compound fields.

### ShippingPostalCode

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** Details for the shipping address for this billing schedule group. Postal code maximum size is 20 characters.

### ShippingState

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** Details for the shipping address for this billing schedule group. State maximum size is 80 characters.

### ShippingStateCode

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update

### ShippingStreet

- **Type:** textarea
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The street address of the shipping address for this billing schedule group. Maximum of 255 characters.

### StartDate

- **Type:** date
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The earliest start date from all billing schedules in the billing schedule group.

### TaxTreatmentId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 61.0
- **Relationship name:** TaxTreatment
- **Relationship type:** relationship
- **Refers to:** [TaxTreatment](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-taxtreatment.html)

### TotalBilledAmount

- **Type:** currency
- **Properties:** Filter, Nillable, Sort
- **Introduced:** API version 55.0
- **Description:** The amount that has been invoiced for all billing schedules within the billing schedule group.

This field is a calculated field.

### TotalPendingAmount

- **Type:** currency
- **Properties:** Filter, Nillable, Sort
- **Introduced:** API version 55.0
- **Description:** The amount that hasn't yet been invoiced for all billing schedules within the billing schedule group.

This field is a calculated field.

### UsageType

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Introduced:** API version 66.0

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [BillingScheduleGroupHistory](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-history.md)

