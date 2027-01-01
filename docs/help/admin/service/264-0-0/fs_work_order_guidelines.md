---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0edbb87684678e3eb44e135704d49a516a8a870e3bb932e92a0e051c375211a9
title: Guidelines for Creating Work Orders for Field Service
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/fs_work_order_guidelines.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.fs_work_order_guidelines.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b0dd299b261c6a3798d898b0d7c35fcbd70c0c0c16a8d734abc88f369ee80609
description: Work orders help you track tasks to be performed on a product. Learn how to create and manage work orders.
products:
  - Field Service
release: "264"
---
# Guidelines for Creating Work Orders for Field Service

Work orders help you track tasks to be performed on a product. Learn how to create and manage work orders.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic (not available in all orgs) and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">The Field Service and Operations core features, managed package, and mobile app are available in <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr></tbody></table>

## View Work Orders

View work orders from the Work Orders tab or the Work Orders related list on the following types of records:

- Accounts
- Assets
- Cases
- Contacts
- Entitlements
- Maintenance plans
- Service contracts
- Return orders
- Return order line items
- Service contracts

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/images/icon_note.png)

Note Add work orders to the console to manage work orders and their associated records in one place.

## Create Work Orders

Create and edit work orders from the Work Orders tab or the Work Orders related list.

When you create a work order, add line items to the work order from the Work Order Line Items related list. Work order line items are tasks that a mobile worker must perform to complete a work order. They can be marked as completed one by one, and they make it easier to track and improve field service processes. Pricing details like discounts and unit price are set at the line item level on work orders.

## Delete Work Orders

Delete work orders on the work order’s detail page or the Work Orders related list. Deleting a work order moves it to the Recycle Bin. Any notes, attachments, activities, line items, and service appointments associated with the work order are also deleted. If you undelete the work order, the associated items are undeleted.

## Create Work Order Hierarchies

Work orders can have child work orders, which are standalone records that can be scheduled, given statuses, and assigned.

Child work orders help you account for cancellations. When work is canceled, you can set the work order status to Canceled and create a child work order. This lets you track first-time rates and analyze cancellation reasons.

## Share Work Orders

You may be able to grant extra access to work orders beyond what your org’s default sharing model allows. However, you can’t make the sharing model more restrictive than the default.

To see who has access to a work order, click **Sharing** on the work order’s detail page. Work order line items inherit their parent work order’s sharing settings. To learn more, see [Limit Access to Field Service Records](https://help.salesforce.com/s/articleView?id=service.fs_sharing.htm&release=264.0.0&type=5 "When you install the Field Service Managed Package, org-wide default sharing settings are set to Public Read/Write for the Work Orders, Work Order Line Item, and Service Appointment objects. Therefore, all users can view and update these records even if the records are owned by other users. However, most Field Service customers choose to limit access to these records so that their team members see only the records that are relevant to them and on a need-to-know basis, for example, a dispatcher with access only to service appointments for the service territories that they manage.").

## How Work Orders and Service Appointments Intersect

Service appointments on work orders and work order line items represent service visits to the customer. While work orders and work order line items let you enter general information about a task, service appointments track details about when, where, and how a visit occurs. Schedule optimization is based on service appointment data.

Work orders and work order line items provide important capabilities, including price book association and Salesforce Knowledge integration. The Field Service mobile app experience is also optimized for service appointments whose parent record is a work order or work order line item.

## Service Resource Preferences

The resource preference related list stores a preferred, required, or excluded resource. When a work order or work order line item is created, the resource preference is copied from the record’s asset, location, or account. Salesforce sets the preference using the first resource preference it finds on asset, then location, then account. If a resource preference exists, Salesforce doesn’t create a new one.

#### See Also

- [Work Order Fields for Field Service](https://help.salesforce.com/s/articleView?id=service.fs_work_order_fields.htm&release=264.0.0&type=5 "Work orders have the following fields. Sometimes you can't see or edit certain fields because of your page layout and field-level security settings.")