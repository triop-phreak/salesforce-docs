---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ca59e6a19e90ad1d1cdd4be4bcc26eb4a2ed7ab01dce02e9e259efa6148d43ea
title: Billing Fields on DisputeItem
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/billing/extended-standard-objects/billing-sforce-api-objects-disputeitem.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/billing-sforce-api-objects-disputeitem.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2b46f73f853fe46c97007b593ebe7e41ef1e330d07147326382eafb7aefd0fab
products:
  - Revenue Cloud
---

# Billing Fields on DisputeItem

Represents a specific invoice line or charge that’s being disputed. The details include the total transaction amount, transaction date, disputed amount, reason, and status of the dispute. This object is available in API version 66.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules

You need the Revenue Cloud Billing license, and the Billing Operations User or the Billing Customer Service User permission set to access this object.

**See Also**  


-   [*Financial Services Cloud Developer Guide*: DisputeItem](https://developer.salesforce.com/docs/atlas.en-us.financial_services_cloud_object_reference.meta/financial_services_cloud_object_reference/sforce_api_objects_disputeitem.htm)

## Fields

### ApprovedAmount

**Type:** currency

**Properties:** Create, Filter, Nillable, Sort, Update

**Description:** The amount that’s approved to be credited to the customer.

### InvoiceLineId

**Type:** reference

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The invoice line ID associated with the dispute.

This field is a relationship field.

**Relationship Name:** Invoice Line

**Refers To:** Invoice Line

