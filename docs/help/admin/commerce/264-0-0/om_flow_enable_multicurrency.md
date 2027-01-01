---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 44a45141f3a4f6225b4293e575aa1233b96034e57a588d508452b94cff4b1c9f
title: Enable Multiple Currencies for Even Exchanges
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/om_flow_enable_multicurrency.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.om_flow_enable_multicurrency.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f1d94af12d1deded5dc396109644023f02ada43461f8eeca5d70988d0b3a434d
description: All Order Management service flows work out of the box, but there are some easy ways to customize service flows and expand their functionality. Orgs that support multiple currencies require customization to support the even exchanges flow. Only the even exchange flow requires customization to support multiple currencies.
products:
  - Commerce
  - Salesforce Order Management
release: "264"
---
# Enable Multiple Currencies for Even Exchanges

All Order Management service flows work out of the box, but there are some easy ways to customize service flows and expand their functionality. Orgs that support multiple currencies require customization to support the even exchanges flow. Only the even exchange flow requires customization to support multiple currencies.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=commerce.om_editions.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

If you don’t have an editable version of the flow yet, [copy a flow template](https://help.salesforce.com/s/articleView?id=commerce.om_flow_copy.htm&release=264.0.0&type=5 "Before you can activate or customize a flow, you need to clone the flow. Cloning creates an editable version that you can modify or activate out-of-the-box on your store. If you set up your store using the Commerce Setup Assistant, your flows are already cloned.").

You can set enable multiple currencies for the even exchanges flow.

1. Click ![Setup](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-om_order_management-264-0-0-production-enus/81cd0e91-91c3-4a2e-a0ae-c5755ded6070/om_order_management/images/om_setup_icon_no_border.png) at the top of the page, and then select **Setup**.
2. In the Quick Find box, enter flows, and select **Flows**.
3. Open your Even Exchange flow.
4. In the list of Create Records elements, select **Pricebook\_Entry**.
5. In the Set Field Values for the Price Book Entry section, click **Add Field**.
6. For Field, enter CurrencyIsoCode.
7. For Value, enter {!Get\_Order\_Summary.CurrencyIsoCode}.
8. Click **Done**.

#### See Also

- [Customizing Order Management Service Flows](https://help.salesforce.com/s/articleView?id=commerce.om_flow_customizations.htm&release=264.0.0&type=5 "The Order Management service flows let customer service representatives (CSRs) help customers with their orders. You can use the provided flows as is, and you can also expand and customize them. Here are some common customizations that you can implement.")