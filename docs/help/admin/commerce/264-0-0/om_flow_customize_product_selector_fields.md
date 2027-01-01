---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8015bad268cac8e817fcd10429613e32c068c8d2416d811e2a9b7ebca79a963f
title: Choose Which Product Selector Fields to Show
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/om_flow_customize_product_selector_fields.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.om_flow_customize_product_selector_fields.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 16b3ebe24924e9794189aea098b4e2a4f5634e04c8af41d67a0f4871db94596e
description: You can use all Order Management service flows out of the box, and you can also customize a flow and expand its functionality. This customization tailors which fields a customer service representative sees when selecting products.
products:
  - Commerce
  - Salesforce Order Management
release: "264"
---
# Choose Which Product Selector Fields to Show

You can use all Order Management service flows out of the box, and you can also customize a flow and expand its functionality. This customization tailors which fields a customer service representative sees when selecting products.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=commerce.om_editions.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

If you don’t have an editable version of the flow yet, [copy a flow template](https://help.salesforce.com/s/articleView?id=commerce.om_flow_copy.htm&release=264.0.0&type=5 "Before you can activate or customize a flow, you need to clone the flow. Cloning creates an editable version that you can modify or activate out-of-the-box on your store. If you set up your store using the Commerce Setup Assistant, your flows are already cloned.").

You can modify the product selector in the cancel, discount, reship, return, and RMA service flows.

1. Click ![Setup](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-om_order_management-264-0-0-production-enus/81cd0e91-91c3-4a2e-a0ae-c5755ded6070/om_order_management/images/om_setup_icon_no_border.png) at the top of the page, and then select **Setup**.
2. In the Quick Find box, enter flows, and select **Flows**.
3. Select the flow that you’re customizing.
4. In the flow, open the Manager tab.
5. Find and select the **Product Selection** screen component.
6. Either click **OMS Product Summary Selection** from the middle preview or add a selector by finding and selecting **OMS Product Summary Selection** from the component section.
7. In the OMS Product Summary Selection section, under columns, add up to 10 fields that you want to make visible to the Selected section.
8. Click **Done**.
9. Click **Save**.
10. If you’re ready to activate the flow, click **Activate**.

#### See Also

- [Customizing Order Management Service Flows](https://help.salesforce.com/s/articleView?id=commerce.om_flow_customizations.htm&release=264.0.0&type=5 "The Order Management service flows let customer service representatives (CSRs) help customers with their orders. You can use the provided flows as is, and you can also expand and customize them. Here are some common customizations that you can implement.")