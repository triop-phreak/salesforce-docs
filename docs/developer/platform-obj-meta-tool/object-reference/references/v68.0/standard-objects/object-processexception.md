---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2bd9d29be245950ae901a147fd5d0e58c6069d64d436d5f3d9b7504f54458f1e
title: ProcessException
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-processexception.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-processexception.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c291aac6ee1f4c2b2ea9d7fe0546bbe911d34f3119b50bd0cfabf4223d38b9b2
products:
  - Salesforce Platform
---
# ProcessException

Represents a business exception, such as a processing failure on an order summary. A separate process is required to resolve the failure that caused the process exception before processing can continue.

## Version

Introduced in API version 50.0.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### AssetId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 64.0
- **Relationship name:** Asset
- **Relationship type:** relationship
- **Refers to:** [Asset](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-asset.html)

### AttachedToId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** ID of the object associated with the ProcessException.

This field is a polymorphic relationship field.
- **Relationship name:** AttachedTo
- **Relationship type:** polymorphic
- **Refers to:** ApplicationForm, [AsyncOperationTracker](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-asyncoperationtracker.html), [CreditMemo](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-creditmemo.html), CustomEntityDataTemplate, [FulfillmentOrder](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-fulfillmentorder.html), [FulfmtRoutgCriteriaGrp](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-fulfmtroutgcriteriagrp.html), [Invoice](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-invoice.html), [Order](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-order.html), [OrderItem](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-orderitem.html), [OrderItemSummary](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-orderitemsummary.html), [OrderPaymentSummary](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-orderpaymentsummary.html), [OrderSummary](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-ordersummary.html), PartyProfile, [Payment](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-payment.html), [PaymentAuthorization](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-paymentauthorization.html), [PaymentGateway](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-paymentgateway.html), [PaymentScheduleItem](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-paymentscheduleitem.html), [Refund](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-refund.html), [ReturnOrder](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-returnorder.html), [WebCart](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-webcart.html), [WebStore](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-webstore.html)

### CaseId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** ID of the case associated with the ProcessException.

This field is a relationship field.
- **Relationship name:** Case
- **Relationship type:** relationship
- **Refers to:** [Case](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-case.html)

### Category

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** ProcessingException type. You can customize the category picklist to represent your business processes.

The default value is `Order Activation`.
- **Possible values:**
  - **Fulfillment** — Fulfillment
  - **Invoicing** — Invoicing
  - **Order Activation** — Order Activation (default)
  - **Order Approval** — Order Approval
  - **Order To Asset** — Order To Asset
  - **Order Item Summary To Asset** — Order Item Summary To Asset
  - **Order To Billing Schedule** — Order To Billing Schedule
  - **Payment** — Payment
- **Default value:** Order Activation

### Description

- **Type:** textarea
- **Properties:** Create, Nillable, Update
- **Description:** Detailed description of the ProcessException.

### ExternalReference

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** Description of external entities associated with the ProcessException.

### GroupById

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 64.0
- **Description:** ID used in the entity to group exceptions, such as the Async Operation Tracker.

This field is a polymorphic relationship field.
- **Relationship name:** GroupBy
- **Relationship type:** polymorphic
- **Refers to:** [AsyncOperationTracker](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-asyncoperationtracker.html), FtestMain

### Message

- **Type:** string
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** Short description of the ProcessException

### OrderSummaryId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** ID of the OrderSummary associated with the ProcessException. The ProcessException component is displayed on this OrderSummary.

This field is a relationship field.
- **Relationship name:** OrderSummary
- **Relationship type:** relationship
- **Refers to:** [OrderSummary](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-ordersummary.html)

### Priority

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** Resolution priority for the ProcessException. You can customize the priority picklist to represent your business processes.

The default value is `Low`.
- **Possible values:**
  - **High** — High
  - **Low** — Low (default)
- **Default value:** Low

### ProcessExceptionNumber

- **Type:** string
- **Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description:** The unique name of the ProcessException, formatted as PE-(00000000).

### Severity

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** Severity of the ProcessException. Each severity value corresponds to one severity category. You can customize the severity picklist to represent your business processes. If you customize the severity picklist, include at least one severity value for each severity category.

The default value is `High`.
- **Possible values:**
  - **High** — High (default)
  - **Low** — Low
- **Default value:** High

### SeverityCategory

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Description:** Severity category of the ProcessException. Each severity category corresponds to one or more severity values. The severity category is used to show the severity icon in the ProcessException list view.
- **Possible values:**
  - **HIGH** — HIGH
  - **LOW** — LOW
  - **MEDIUM** — MEDIUM

### Status

- **Type:** picklist
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** Status of the ProcessException. Each status corresponds to one status category, shown here in parentheses. You can customize the status picklist to represent your business processes. If you customize the status picklist, include at least one status value for each status category.

The default value is `New`.
- **Possible values:**
  - **Ignored** — Ignored
  - **New** — New (default)
  - **Paused** — Paused
  - **Resolved** — Resolved
  - **Triaged** — Triaged
  - **Voided** — Voided
- **Default value:** New

### StatusCategory

- **Type:** picklist
- **Properties:** Filter, Group, Restricted picklist, Sort
- **Description:** Status category of the ProcessException. Each status category corresponds to one or more statuses.
- **Possible values:**
  - **ACTIVE** — ACTIVE
  - **INACTIVE** — INACTIVE
  - **RESOLVED** — RESOLVED

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [ProcessExceptionChangeEvent](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-change-event.md): Introduced in API version 62.0.

- [ProcessExceptionOwnerSharingRule](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-ownersharingrule.md)

- [ProcessExceptionOwnerSharingRule](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-ownersharingrule.md)

