---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 939ba6c816bc69dacfe157c59296dd2edd39a839858e5634503f6f05cb4bc0be
title: Order Management Lifecycle Types
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/om_order_lifecycle_types.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.om_order_lifecycle_types.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f676db24d887c92518631730ec30a6b47b0cede5002dc441b4d3cbab41499b25
description: An order summary’s lifecycle type specifies whether you manage it with Order Management features.
products:
  - Commerce
  - Salesforce Order Management
release: "264"
---
# Order Management Lifecycle Types

An order summary’s lifecycle type specifies whether you manage it with Order Management features.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=commerce.om_editions.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

Each order summary has one of two lifecycle types.

**Managed**

- Use the managed lifecycle type for B2C and B2B orders that are processed only by Order Management.
- Process a managed order using built-in Order Management features, such as flow core actions and API calls.
- Order Management automatically updates most fields on records associated with a managed order summary, including financial data fields.
- Users can’t directly modify most fields on records associated with a managed order summary. (For details, see Object Reference in the Salesforce developer documentation.)
- Managed order summaries count toward the number of order summaries allowed by your license.

**Unmanaged**

- Use the unmanaged lifecycle type for orders that are processed by an external system or that don’t require processing.
- Process an unmanaged order using an external system, such as an ERP system, and update the corresponding data in Salesforce as needed.
- You can’t use most Order Management features to process an unmanaged order.
- Order Management doesn’t automatically calculate financial data fields on records associated with an unmanaged order summary.
- Users with the Edit Unmanaged Order Summaries or B2B Commerce Integrator User permission can modify most fields on records associated with an unmanaged order summary. (For details, see Object Reference in the Salesforce developer documentation.)

#### See Also

- [Order Management Lifecycle Stages](https://help.salesforce.com/s/articleView?id=commerce.om_order_lifecycle_stages.htm&release=264.0.0&type=5 "Each order in Order Management moves through a series of stages that collectively make up the order lifecycle.")
- [Order Management Lifecycle Statuses](https://help.salesforce.com/s/articleView?id=commerce.om_lifecycle_object_status.htm&release=264.0.0&type=5 "Each object type has status categories with default statuses that reflect the order lifecycle. Find these statuses in Object Manger, in the Statuses section of an object type. You can’t change the status categories, but you can customize and add statuses as long as you associate each status with a status category. Having status categories that never change is helpful if you have custom processes that depend on a record’s status category.")
- [Choose the Lifecycle Type for an Order](https://help.salesforce.com/s/articleView?id=commerce.om_choosing_the_lifecycle_type_for_an_order.htm&release=264.0.0&type=5 "You set the lifecycle type for an order when you create an order summary.")