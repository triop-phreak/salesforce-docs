---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 59b215b0f14d2908e85bb9f5904e8dcb8f9d28233dc7fe6ab7d660d19b0d359a
title: PaymentInitiationSource
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-paymentinitiationsource.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-paymentinitiationsource.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c38d414bbd11362cf5e09171cbc486e87a239d43f316f7dd48925237bdf2130a
products:
  - Salesforce Platform
---
# PaymentInitiationSource

Represents the originating source of a payment. This information helps other Salesforce products integrate with Salesforce Payments.

## Version

Introduced in API version 63.0.

## Supported Calls

`describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `update()`

## Special Access Rules
- To access Salesforce Payments objects, you must have a Salesforce Payments license with the Payments permission enabled for your org. Salesforce Payments entities are available only in Lightning Experience.

## Fields

### AccountId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The account record that initiated this payment.

This field is a relationship field.
- **Relationship name:** Account
- **Relationship type:** relationship
- **Refers to:** [Account](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-account.html)

### Application

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description:** Salesforce application initiating the payment.
- **Possible values:**
  - **Collections** — Collections
  - **Commerce** — Commerce
  - **Custom** — Custom
  - **FieldService** — FieldService
  - **OrderManagement** — OrderManagement
  - **Payments** — Payments
  - **Revenue** — Revenue
  - **Sales** — Sales
  - **Scheduler** — Scheduler
  - **Service** — Service

### Channel

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The origin of the submitted payment. For example, D2C, virtual terminal, or merchant MOTO (mail order or phone order).

### CollectionPlanId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The collection plan record that submitted payment. This field is available only for merchant-initiated payment collections. For example, a merchant collects an outstanding balance using a Pay Now payment link or over the phone.

This field is a relationship field.
- **Relationship name:** CollectionPlan
- **Relationship type:** relationship
- **Refers to:** CollectionPlan

### ContactId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The contact record of the contact that made the payment.

This field is a relationship field.
- **Relationship name:** Contact
- **Relationship type:** relationship
- **Refers to:** [Contact](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-contact.html)

### InvoiceId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Relationship name:** Invoice
- **Relationship type:** relationship
- **Refers to:** [Invoice](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-invoice.html)

### Name

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort, Update
- **Description:** Name of the payment initiation source record. For example, d9e01178-b6878-2f4b-a14d-b0132b7ret67

### OpportunityId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The opportunity record that made the payment.

This field is a relationship field.
- **Relationship name:** Opportunity
- **Relationship type:** relationship
- **Refers to:** [Opportunity](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-opportunity.html)

### OrderSummaryId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The order summary record that initiated the payment. This field is available with Salesforce Order Management and Commerce applications.

This field is a relationship field.
- **Relationship name:** OrderSummary
- **Relationship type:** relationship
- **Refers to:** [OrderSummary](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-ordersummary.html)

### PaymentCartId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 66.0
- **Relationship name:** PaymentCart
- **Relationship type:** relationship
- **Refers to:** PaymentCart

### PaymentScheduleItemId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The payment schedule item record that initiated the payment. This field is available only with the Scheduler application.

This field is a relationship field.
- **Relationship name:** PaymentScheduleItem
- **Relationship type:** relationship
- **Refers to:** [PaymentScheduleItem](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-paymentscheduleitem.html)

### Process

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** Component within the application that’s initiating the payment. Maximum length of the string is 255 characters. For example, managed or custom checkout, product description page (PDP).

### QuoteId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The quote record that initiated the payment.

This field is a relationship field.
- **Relationship name:** Quote
- **Relationship type:** relationship
- **Refers to:** [Quote](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-quote.html)

### ServiceAppointmentId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The service appointment record that initiated the payment. This field is available only with the Field Service application.

This field is a relationship field.
- **Relationship name:** ServiceAppointment
- **Relationship type:** relationship
- **Refers to:** [ServiceAppointment](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-serviceappointment.html)

### SiteId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The site record that initiated the payment. This field is for applications that don't have a web store, but created a digital experience site to accept payments

This field is a relationship field.
- **Relationship name:** Site
- **Relationship type:** relationship
- **Refers to:** [Site](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-site.html)

### WebCartId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The web cart record that submitted the payment.

This field is a relationship field.
- **Relationship name:** WebCart
- **Relationship type:** relationship
- **Refers to:** [WebCart](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-webcart.html)

### WebStoreId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The web store record that initiated the payment. For example, a B2B, D2C, or Pay Now store.

This field is a relationship field.
- **Relationship name:** WebStore
- **Relationship type:** relationship
- **Refers to:** [WebStore](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-webstore.html)

### WorkOrderId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The work order record that submitted the payment. This field is available only for the Field Service application.

This field is a relationship field.
- **Relationship name:** WorkOrder
- **Relationship type:** relationship
- **Refers to:** [WorkOrder](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-workorder.html)

### WorkOrderLineItemId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The work order line item record that made the payment. This field is only available with the Field Service application.

This field is a relationship field.
- **Relationship name:** WorkOrderLineItem
- **Relationship type:** relationship
- **Refers to:** [WorkOrderLineItem](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-workorderlineitem.html)

