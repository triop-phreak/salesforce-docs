---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 320b39d093b503c54f91453d35a3022363be99ada43a7a16189e0444ae3bb9aa
title: Configure the Procedure Plan for Pricing
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/advanced_orders_configure_procedure_plan_pricing.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.advanced_orders_configure_procedure_plan_pricing.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: dedeef8c1fd633d6f8661736a04a9a90076cad0eb84319f24e7ec44c0c2b3350
description: Associate the pricing procedure with a procedure plan and activate it so that pricing runs during order capture.
release: "264"
---
# Configure the Procedure Plan for Pricing

Associate the pricing procedure with a procedure plan and activate it so that pricing runs during order capture.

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
      </table>

1. From Setup, navigate to **Procedure Plan** | **Procedure Plan Definitions** | **New**.
2. Enter the procedure plan details.
    
    - Title: Pricing
    - Process Type: Order Capture (or MACGOrderCapture)
    - Primary Object: Order (Order)
    - Context Definition: AdvOrderSalesTxnContext\_\_stdctx
    - DefaultReadContextMapping and DefaultSaveContextMapping: OrderEntitiesMapping
3. Add a procedure plan section.
    
    - Name: Pricing, Section Type: Pricing Procedure
    - Phase: Pricing, Resolution Type: Default
    - ReadContextMapping and SaveContextMapping: OrderEntitiesMapping
    - Procedure: Select Retail List Price Procedure
4. Click **Save** and activate the procedure plan definition version (IsActive = true).

For more information, see [Penny Perfect Pricing](https://help.salesforce.com/s/articleView?id=xcloud.ppp_parent.htm&type=5&language=en_US).