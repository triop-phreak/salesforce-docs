---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a3fa0ba1020c40841d78148d50bde340fbef790daa824fbf101f12974e033b8c
title: Billing Fields on Dispute
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/billing/extended-standard-objects/billing-sforce-api-objects-dispute.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/billing-sforce-api-objects-dispute.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e7a6f2e08748d583006e98d321126e323fc894b66c3ebfa6857c976d81144818
products:
  - Revenue Cloud
---

# Billing Fields on Dispute

Represents the details of a billing dispute that involves one invoice and one or more disputed invoice lines. The details include the disputed amount, the approved amount, and the dispute type, subtype and status. This object is available in API version 66.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules

You need the Revenue Cloud Billing license, and the Billing Operations User or the Billing Customer Service User permission set to access this object.

**See Also**

- [_Financial Services Cloud Developer Guide_: Dispute](https://developer.salesforce.com/docs/atlas.en-us.financial_services_cloud_object_reference.meta/financial_services_cloud_object_reference/sforce_api_objects_dispute.htm)

## Fields

### InvoiceId

**Type:** reference

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The invoice ID associated with the dispute.

This field is a relationship field.

**Relationship Name:** Invoice

**Refers To:** Invoice

### RevisedDueDate

**Type:** dateTime

**Properties:** Filter, Nillable, Sort

**Description:** The revised due date for the invoice.

### BillingSuspensionDate

**Type:** dateTime

**Properties:** Filter, Nillable, Sort

**Description:** The date when billing for the account is suspended.

### BillingResumptionDate

**Type:** dateTime

**Properties:** Filter, Nillable, Sort

**Description:** The date when billing for the account is resumed.

### RevisedBillToContact

**Type:** reference

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The revised billing contact for the invoice.

This field is a relationship field.

**Relationship Name:** Contact

**Refers To:** Contact

### ResolutionAction

**Type:** picklist

**Properties:** Filter, Group, Nillable, Restricted picklist, Sort

**Description:** The action taken to resolve the dispute.

Valid values are `Resolve with No Action` or `Issue Credit Memo`

### ResolutionActionStatus

**Type:** picklist

**Properties:** Filter, Group, Nillable, Restricted picklist, Sort

**Description:** The status of the resolution action.

Valid values are `In Progress`, `Closed`, or `Error`

### MaySetContactAsDefault

**Type:** boolean

**Properties:** Create, Defaulted on create, Filter, Group, Sort, Update

**Description:** Indicates whether the revised billing contact is set as default for future invoices ( `true`) or not ( `false`).

The default value is `false`.

### PaymentId

**Type:** reference

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The payment that's related to the dispute. Available in API version 69.0 and later.

This field is a relationship field.

**Relationship Name:** Payment

**Refers To:** Payment

### RefundId

**Type:** reference

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The refund that's related to the dispute. Available in API version 69.0 and later.

This field is a relationship field.

**Relationship Name:** Refund

**Refers To:** Refund

### UsageType

**Type:** picklist

**Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update

**Description:** Specifies the name of the cloud or function that uses the Dispute object.

Valid value is `Billing`.
