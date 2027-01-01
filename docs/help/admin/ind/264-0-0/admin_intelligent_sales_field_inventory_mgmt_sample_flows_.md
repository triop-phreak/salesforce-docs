---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 228b1fe509ced51e550e6afb0902d6dc0c8ea65de96a3efab192a4b750804a94
title: Intelligent Sales Sample Flows for Field Inventory Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/admin_intelligent_sales_field_inventory_mgmt_sample_flows_.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.admin_intelligent_sales_field_inventory_mgmt_sample_flows_.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 249b7439f999d6cc4541e92c2f912cc913fa88acc054a36fba49d67155174fcf
description: Manage your serialized inventories using the Intelligent Sales Sample Flows for Field Inventory Managements. Capture and fulfill product requests and ensure all products are accounted for by performing cycle counts with built-in business processes designed to optimize field inventory management. To ensure that the flows meet your business’ unique needs, flows are customizable.
products:
  - Life Sciences
release: "264"
---
# Intelligent Sales Sample Flows for Field Inventory Management

Manage your serialized inventories using the Intelligent Sales Sample Flows for Field Inventory Managements. Capture and fulfill product requests and ensure all products are accounted for by performing cycle counts with built-in business processes designed to optimize field inventory management. To ensure that the flows meet your business’ unique needs, flows are customizable.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col>
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Available in: Lightning Experience</p>
            <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health Cloud
              or Life Sciences Cloud</p>
          </td>

        </tr>
      </tbody>
    </table>

With sample flows such as Trial Request Management and Loan Request Management, your customers can take your products for a test drive and return them safely to you. If you have products you give out as samples, then the Sample Request Management flow is for you. You even have flows designed to facilitate the process of product retrieval and efficiently manage cycle counts. Leverage the full potential of these flows by customizing them as per your unique business needs.

Let’s take a quick look at the sample flows and what they can do for your business.

 
| Sample Flow | Description |
| --- | --- |
| Sample Request Management (Request Capture and Request Fulfillment) | This flow captures the provider's request for a sample product, then fulfills the request when the product is delivered to the provider. It also updates the serialized product inventory and captures the provider's e-signature for regulatory compliance. |
| Trial Request Management (Request Capture and Request Fulfillment) | This flow captures the provider's request for a trial product, then fulfills the request when the product is delivered to the provider. It links the request with a new or existing opportunity, creates an order, and updates the serialized product inventory. The flow also captures the provider's e-signature for regulatory compliance. |
| Loan Request Management (Request Capture and Request Fulfillment) | This flow captures the provider's request for a trial product, then fulfills the request when the product is delivered to the provider. It also creates an order for the delivered product, updates the serialized product inventory, and captures the provider's e-signature for regulatory compliance. |
| Product Retrieval Management (Retrieval of Trial and Loan Products) | This flow enables the retrieval of a product provided as a loan or a trial. It captures the product condition details and quantity at the time of retrieval and updates the serialized product inventory. It also captures the provider's e-signature for regulatory compliance. |
| Mark as Lost | The Mark as Lost cycle count flow updates the serialized product inventory by marking a product as lost during a cycle count. |
| Relate to Order | The Relate to Order cycle count flow updates the serialized product inventory by relating a product to a new or existing order during a cycle count. You also have the option of linking the order with an existing visit for the selected account. |

To learn more about the sample flows and get instructions for deploying them to Salesforce, see [Accelerator: Intelligent Sales Sample Flows](https://hlsaccelerators.developer.salesforce.com/s/bundle/a9E5f000000PLAoEAO/intelligent-sales-sample-flows).