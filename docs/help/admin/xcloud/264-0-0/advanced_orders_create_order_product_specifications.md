---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 48b77d37e60f30c3752447db006ea3ad50abf3a8de4ca8273ae921ba064cc235
title: Create Order Product Specifications for Advanced Orders for Telesales
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/advanced_orders_create_order_product_specifications.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.advanced_orders_create_order_product_specifications.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 993bcc40167850521dc4e84837348756d695771e4e982669c807a5948af26ff5
description: Set the rules (OrderItemSpec) that govern individual order line items, such as pricing classifications, allowed units of measure, inventory movement types, and quantity suggestion methods.
release: "264"
---
# Create Order Product Specifications for Advanced Orders for Telesales

Set the rules (OrderItemSpec) that govern individual order line items, such as pricing classifications, allowed units of measure, inventory movement types, and quantity suggestion methods.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p style="margin-bottom:0;"><a href="https://help.salesforce.com/s/articleView?id=xcloud.advanced_orders_editions_permissions.htm&amp;type=5&amp;language=en_US" target="_blank">View supported editions</a></p>
            </td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="vertical-align:top;" id="d3604e79">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d3604e79 ">To create order product specifications:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d3604e79 ">Order Capture for Manufacturing</td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select **Order Product Specification**.
2. Click **New**.
3. Enter the required details.
    
     
    | Field | Description |
    | --- | --- |
    | Name | Name of the order product specification. |
    | Active | Indicates whether the order product specification is active. |
    | Internal Organization Unit | Business unit (IOU) that owns and scopes this order product specification. |
    | Item Pricing Group | Classification of the item template used during pricing engine calculations. |
    | Description | Description of the order product specification. |
    | Usage Type | Business process or application context that this record applies to. |
    | Short Description | Shortened text (maximum 20 characters) optimized for display on mobile apps or compact interfaces. |
    | Is Closed Authorization List | When enabled, restricts ordering so reps can only select products explicitly included in authorized customer listings or assortments. |
    | Movement Type | Specifies the direction of inventory movement (for example, standard issue, return, or sample dispatch) when line items are added. |
    | Quantity Suggestion Method | Defines the logic used to prefill or recommend line-item order quantities (for example, based on historical order averages or target rules). |
    | Default Logistic Unit | Sets the default bulk or shipping unit of measure for the line item. |
    | Default Scan Unit | Sets the default individual or barcode scan unit of measure for the line item. |
4. Click **Save**.