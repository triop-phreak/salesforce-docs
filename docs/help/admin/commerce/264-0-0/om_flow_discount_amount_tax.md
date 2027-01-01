---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cef434dcfc84d4cac619305b736d6bb4f53caa87b9fa127b998f63d94f9ff166
title: Set the Discount Tax Type
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/om_flow_discount_amount_tax.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.om_flow_discount_amount_tax.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 043d47faaf4e5997e96c5e854c2dcf8b45472c9bd6038a6f19def242c5f280ef
description: You can use all Order Management service flows out of the box, and you can also customize a flow and expand its functionality. This customization sets the discount tax type based on your store’s locale. Depending on the discount tax type, when a customer service representative discounts an amount off an order, the amount either does or doesn’t include the tax amount. You can set a discount tax type in the discount flow.
products:
  - Commerce
  - Salesforce Order Management
release: "264"
---
# Set the Discount Tax Type

You can use all Order Management service flows out of the box, and you can also customize a flow and expand its functionality. This customization sets the discount tax type based on your store’s locale. Depending on the discount tax type, when a customer service representative discounts an amount off an order, the amount either does or doesn’t include the tax amount. You can set a discount tax type in the discount flow.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=commerce.om_editions.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

If you don’t have an editable version of the flow yet, [copy a flow template](https://help.salesforce.com/s/articleView?id=commerce.om_flow_copy.htm&release=264.0.0&type=5 "Before you can activate or customize a flow, you need to clone the flow. Cloning creates an editable version that you can modify or activate out-of-the-box on your store. If you set up your store using the Commerce Setup Assistant, your flows are already cloned.").

You can set a discount tax type in the discount flow.

1. Click ![Setup](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-om_order_management-264-0-0-production-enus/81cd0e91-91c3-4a2e-a0ae-c5755ded6070/om_order_management/images/om_setup_icon_no_border.png) at the top of the page, and then select **Setup**.
2. In the Quick Find box, enter flows, and select **Flows**.
3. Select the flow that you’re customizing.
4. In the flow, open the Manager tab.
5. Find and select the **discountAmountType** variable.
    - If your store uses a Net tax policy, we recommend setting the default value to AmountWithoutTax.
    - If your store uses a Gross tax policy, we recommend setting the default value to AmountWithTax.
6. Click **Done**.
7. Click **Save**.
8. If you’re ready to activate the flow, click **Activate**.

#### See Also

- [Customizing Order Management Service Flows](https://help.salesforce.com/s/articleView?id=commerce.om_flow_customizations.htm&release=264.0.0&type=5 "The Order Management service flows let customer service representatives (CSRs) help customers with their orders. You can use the provided flows as is, and you can also expand and customize them. Here are some common customizations that you can implement.")