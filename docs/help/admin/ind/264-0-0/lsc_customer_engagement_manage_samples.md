---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5280cf8f82fb49a1eaa61550bb440ae7b52d2be60aa725179116851948009a06
title: Manage Sample Inventory
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_customer_engagement_manage_samples.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_customer_engagement_manage_samples.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3de85d6ffe1e7d5cd025f8241595bbca72a6cf2511de9dac2bed544901d96aca
description: Sample Inventory Management provides a unified view of transactions, shipments, inventory counts, and assigned batches. Stay on top of items that require urgent attention, such as pending acknowledgments of transferred samples. Track inventory operations in a timeline, create product requests, and submit your inventory counts all on one screen.
products:
  - Life Sciences
release: "264"
---
# Manage Sample Inventory

Sample Inventory Management provides a unified view of transactions, shipments, inventory counts, and assigned batches. Stay on top of items that require urgent attention, such as pending acknowledgments of transferred samples. Track inventory operations in a timeline, create product requests, and submit your inventory counts all on one screen.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)

Note The Sample Inventory Management Dashboard is available only on the web and not in the iPad.

## Product Disbursements Graph

Get an overview of all the different products you disbursed over a selected period of time with the Product Disbursement graph. Use predefined, time-based filters to analyze your disbursement data, and view a summary of the quantities disbursed.

You can track multiple products in the graph, and add a filter to show disbursements made over 3 months, 6 months, and 12 months.

## Batch Assignments

Stay organized and up-to-date with the Batch Assignments component that helps you view the batches assigned to you, and navigate to the batch records from the dashboard.

You can do the following in the Batch Assignments component.

- View the product’s expiry date.
- Check the production batch number.
- Check whether the batch assignment is active or not.
- Select Manage Assignments to see the entire list of product batch items.

## Inventory Storage Addresses

Define where your sample inventory is stored with the Inventory Storage Addresses component. You can create multiple addresses for your inventory, and navigate to the record list to view details and edit and add new addresses. On the dashboard, you see only the latest inventory address.

## Inventory Count Assessments

Use Inventory Count Assessments to prepare for your visits and to maintain accurate and up-to-date inventory levels.

Inventory count assessments are of the following types.

- Initial: To declare the initial quantity of inventory you receive from the sample inventory admin. When you’re declaring your inventory count for the first time, you can only create an Initial type assessment. Without a record for an initial assessment, you can’t submit other types of assessments.
- Ad hoc: An unplanned inventory count to prepare for an upcoming visit.
- Periodic: To comply with organizational guidelines, such as when a company mandates inventory counts at regular intervals.
- Audited: A self audit or a declaration of inventory count, or a peer audit of an inventory count assessment. To request for a peer audit, you must be assigned the Request Multiple Inventory Count Assessment Audits user perm that lets you submit a count for approval. The peer auditor is assigned the Audit Inventory Count Assessment user perm that lets the auditor verify the submission.

The inventory count data is stored in two objects. Inventory Count Assessment captures the overview of the count, such as where the assessment takes place and the assessment type. The details of the assessment, such as the product selected and the quantity recorded, are captured in Inventory Count Assessment Product Batch Item.

## Inventory Operations Timeline

The Inventory Operations Timeline offers a comprehensive overview of all your transactions and product requests, arranged in descending chronological order. View details of each transaction, including the relevant sample product, quantity, date, and status, and filter the view by selecting inventory operations or product requests. Create records, and view and edit existing records from the timeline itself.

The inventory operation timeline shows the details of two types of transactions—inventory operations and product requests.

- Inventory operations represent the latest transactions that are relevant to you, including transfer in, transfer out, return, and adjustments of sample products.
- Product requests represent the product samples you request to be transferred from a warehouse.

When you submit an inventory operation, the system creates an Inventory Operation record and a related Product Transfer record. The Inventory Operation record captures the source and destination locations and the operation type, while the Product Transfer record captures the details of the quantity, product batch, and status. An Inventory Operation record can have multiple Product Transfers records associated with it

## Received Inventory Acknowledgment

Track all the product transfers that need your acknowledgment in the Received Inventory Acknowledgments component. The component consists of two tabs for inbound samples—Shipments and Transfers.

- When another sales rep creates a Transfer Out operation to send you samples, the system creates a corresponding Transfer In record that appears in the Transfers tab in your dashboard.
- The Shipments tab represents sample products transferred from manufacturing warehouses in response to product requests that you raise.

The key difference between shipments and transfer scenarios is in the use of the source location. For shipments, the source location is either blank or set to a location with a location type that doesn’t represent the user’s inventory. For transfer scenarios, both the source location and the destination locations have location types that represent the user’s inventory.

**Partial Acceptance of Transferred Samples**

When a sales rep creates a Transfer Out operation, the full quantity that's sent is deducted from the sender's inventory, and the system creates a corresponding Transfer In record in the recipient's dashboard.

When you acknowledge a system-created Transfer In, you can accept a quantity that's lower than the quantity that was sent. For example, if 10 units were sent and you accept 7 units, only 7 units are credited to your inventory.

When the quantity received is lower than the quantity sent on a system-created Transfer In,Inventory Operation record's IsException field is set to true. You don't have to enable exception handling separately — the flag is set automatically. Also, a comment is required before you can save the acknowledgment.

The quantity that you don't accept isn't returned to the sender's inventory. A partial receipt can mean different things—for example, unwanted stock, an incorrect quantity that was entered by the sender, or damage or loss in transit—and each of those situations requires a different correction.

To keep both inventories accurate and auditable, we recommend that you acknowledge the full quantity that was sent, and then create a Transfer Out operation to send the excess quantity back to the sender.

- **[Create Inventory Count Assessments](https://help.salesforce.com/s/articleView?id=ind.lsc_sample_inventory_management_perform_submit_inventory_counts.htm&release=264.0.0&type=5)**  
    Maintain inventory levels, and verify inventory availability before every sample drop from the Sample Inventory Management dashboard. Configure periodic inventory counts, and conduct self-audits.
- **[Discrepancy Adjustments for Inventory Counts](https://help.salesforce.com/s/articleView?id=ind.lsc_sample_inventory_management_adjustment_discrepancies_assessments.htm&release=264.0.0&type=5)**  
    When you record a discrepancy in the inventory count, Sample Inventory Management adjusts the system count positively or negatively to match the actual count.
- **[Transfer Sample Inventory Between Users and Locations](https://help.salesforce.com/s/articleView?id=ind.lsc_sample_inventory_management_create_transfer_out.htm&release=264.0.0&type=5)**  
    Transfer samples from one user to another user, between locations, or from the central warehouse from the Sample Inventory Management dashboard.
- **[Return Sample Inventory to the Warehouse](https://help.salesforce.com/s/articleView?id=ind.lsc_sample_inventory_management_create_return_type.htm&release=264.0.0&type=5)**  
    Send damaged, obsolete, or unwanted inventory back to the warehouse from the Sample Inventory Management dashboard.
- **[Manually Adjust a Sample Inventory Count Discrepancy](https://help.salesforce.com/s/articleView?id=ind.lsc_sample_inventory_management_create_adjustment.htm&release=264.0.0&type=5)**  
    To rectify an inventory count error, you can manually adjust the count in the Sample Inventory Management dashboard.
- **[Submit a Request to Replenish Sample Inventory](https://help.salesforce.com/s/articleView?id=ind.lsc_sample_inventory_management_create_product_request.htm&release=264.0.0&type=5)**  
    When inventory runs low and you require replenishment, you can request samples in the Sample Inventory Management dashboard.
- **[Acknowledge Received Samples from Transfers and Shipments](https://help.salesforce.com/s/articleView?id=ind.lsc_sample_inventory_management_acknowledge_received_samples.htm&release=264.0.0&type=5)**  
    In the Sample Inventory Management dashboard, confirm the receipt of samples transferred to you from a sales rep or when your inventory is replenished. After you acknowledge receipt, your sample inventory count is updated.
- **[Return Samples or Mark Transfers As Duplicate](https://help.salesforce.com/s/articleView?id=ind.lsc_sample_inventory_management_return_mark_duplicate.htm&release=264.0.0&type=5)**  
    Keep your sample inventory levels up-to-date by returning transfers that you don’t need or by marking transfers as duplicate. The Return to Sender option creates a corresponding Transfer In inventory operation record in the sender’s dashboard.
- **[Fix Unresolved Product Disbursements](https://help.salesforce.com/s/articleView?id=ind.lsc_sample_inventory_management_fix_unresolved_product_disbursements.htm&release=264.0.0&type=5)**  
    Sample Inventory Management helps you to go forward with sample drops even when you have insufficient inventory on record, but sufficient inventory at hand.

#### See Also

- [Sample Inventory Management](https://help.salesforce.com/s/articleView?id=ind.lsc_sample_inventory_management.htm&release=264.0.0&type=5 "Help users request and manage samples in one place. Define product batches and unique identifiers to simplify the tracking of the inventory operations. Configure inventory operations, counts, and other options in the sample inventory dashboard.")