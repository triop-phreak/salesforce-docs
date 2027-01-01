---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5456051323b251a6e135cbe7850f0e1ec07d0e95b9be0ff880a99eb26295341b
title: Add the Calculate Price Button
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/pricing_add_calculate_price_button.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.pricing_add_calculate_price_button.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: aa91562505f2a4d861704ab17ef23e9bf108ea840569d8292f3dd2d770f708ba
description: To make the standard button for pricing action visible on your object’s record page, configure the object’s page layout from Object Manager.
products:
  - Revenue Cloud
release: "264"
---
# Add the Calculate Price Button

To make the standard button for pricing action visible on your object’s record page, configure the object’s page layout from Object Manager.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d208331e37">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d208331e37 ">To edit page layouts:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d208331e37 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

Before you begin, define the pricing parameters that connect the pricing action button to your context definition, mapping, and pricing procedure. See [Configure Pricing Action Parameters for Standard Objects](https://help.salesforce.com/s/articleView?id=ind.pricing_configure_pricing_action_parameters_for_standards_objects.htm&type=5&language=en_US)

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_important.png)

Important

Salesforce Pricing doesn't work directly with the `SalesTransactionContext__stdctx` base context definition. To configure Standard Pricing Actions, always [extend the base context](https://help.salesforce.com/s/articleView?id=ind.qocal_extend_and_use_sales_transaction_context_definition.htm&language=en_US&type=5). An extended context definition inherits the structure, nodes, and attributes from the base context definition while allowing you to add custom nodes, attributes, and tags for your pricing logic.

The standard Calculate Price button is only for pricing Salesforce objects and doesn't support custom data hydration.

The more complex Quotes and Orders logic, which uses custom hydration for bundles and derived products, requires a custom-built pricing button that can act on persisted (saved) data. Therefore, the standard button should not be considered a replacement for Transaction Management's pricing logic.

1. From Setup, in Object Manager, select any one of these objects: Quote, Order, Contract, Case, and Opportunity. For example, let’s select Opportunity.
2. Select **Page Layouts**, and then click **Opportunity Layout**.
3. In the palette, click **Buttons**.
4. Drag **Calculate Price** to the Opportunity Detail section under Salesforce Mobile and Lightning Experience Actions in the layout.
5. Save your changes.
    
    ![Add Calculate Price Button](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/pricing/pricing_add_calculate_price_button.png)