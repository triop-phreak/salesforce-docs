---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 67fe7db93e91e236972e7a63d9e3284a31eb9624f7ac3b2bc08b2d098ab394b4
title: Create a Technical Product
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/dro_creating_a_technical_product.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.dro_creating_a_technical_product.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 74b52daa91a2f066c3a932f28926426ebb27d7b914333d1a02402408ba3539de
description: To create technical products in Dynamic Revenue Orchestrator (DRO), follow these instructions.
products:
  - Revenue Cloud
release: "264"
---
# Create a Technical Product

To create technical products in Dynamic Revenue Orchestrator (DRO), follow these instructions.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d176671e37">User
              Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d176671e37 ">To create a technical product:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d176671e37 ">
              <p>Fulfillment Designer </p>
              <p>OR</p>
              <p style="margin-bottom:0;">DRO Admin</p>
            </td>

          </tr>
        </tbody>
      </table>

1. In Setup, find and select **Dynamic Revenue Orchestrator**.
2. Select **Products**.
3. Click **New**.
4. Enter a descriptive name for the Product.
5. Select the product type.
6. To manage the product as an asset, mark the product as assetizable.
7. Select the decomposition scope. To set the default order decomposition to line item, select **None**.
    1. To set a custom decompostion scope, select **Custom** in the Decomposition Scope dropdown list.
    2. Select from the list of custom fulfillment scope configs available in the org. To create a custom fulfillment scope, see [Create Custom Fulfillment Scope Configuration](https://help.salesforce.com/s/articleView?id=ind.dro_create_custom_scope_config.htm&release=264.0.0&type=5 "Custom scopes use a configurable field in the line item or product object as the scope identifier. This identifier defines how fulfillment line items and steps are instantiated. During decomposition and orchestration, custom scopes group fulfillment order line items and steps according to the scope identifier.").
        
        If the product is marked as assetizable, also select a custom fulfillment scope configuration that is assetizable.
        
        ![Configure custom scope in technical product.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/dro/dro_product_decomp_scope.png)
8. Select the fulfillment quantity calculation method. Selecting **None** defaults to Aggregate.
9. To begin decomposition, mark the product as activate.
10. Save your changes.