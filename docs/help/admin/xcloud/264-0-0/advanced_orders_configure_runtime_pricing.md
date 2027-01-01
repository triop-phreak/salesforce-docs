---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e8980f3d6b982bd0100d9c1a5722c7a982786fb2c16b08e81e0a049fd3b82c62
title: Configure Runtime Pricing Procedures
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/advanced_orders_configure_runtime_pricing.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.advanced_orders_configure_runtime_pricing.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ff833d36cbfafd7b648af8ef8f0b0361a30608669d8d562ddeb074004322875e
description: Pricing executes against qualified items using the AdvOrderSalesTxnContext__stdctx context payload.
release: "264"
---
# Configure Runtime Pricing Procedures

Pricing executes against qualified items using the AdvOrderSalesTxnContext\_\_stdctx context payload.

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

Configure the pricing decision table, the pricing procedure, and the pricing procedure plan so that Penny Perfect Pricing calculates net unit prices for qualified items during order capture. Pricing runs against the `AdvOrderSalesTxnContext__stdctx` context payload.

- **[Verify the Pricing Decision Table](https://help.salesforce.com/s/articleView?id=xcloud.advanced_orders_verify_pricing_decision_table.htm&release=264.0.0&type=5)**  
    Verify that the pricing decision table is active and refreshed so that it picks up the current price book data.
- **[Create the Pricing Expression Set (Pricing Procedure)](https://help.salesforce.com/s/articleView?id=xcloud.advanced_orders_create_pricing_expression_set.htm&release=264.0.0&type=5)**  
    Create a pricing procedure that looks up list prices and calculates net unit prices for order line items.
- **[Configure the Procedure Plan for Pricing](https://help.salesforce.com/s/articleView?id=xcloud.advanced_orders_configure_procedure_plan_pricing.htm&release=264.0.0&type=5)**  
    Associate the pricing procedure with a procedure plan and activate it so that pricing runs during order capture.