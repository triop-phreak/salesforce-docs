---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 12c4853e7ae7c08b43c40ec1a7ce61b32664db9e3d54ef8757d595a0e7c6803f
title: Use Real Data to Customize the Order Summary Pages in B2B Commerce Aura
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/comm_order_details_for_config.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.comm_order_details_for_config.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0053b6907b7bf9a776d8013b31707343da55bff1ceb48750b1abcb373230165e
description: If you have a B2B store created with the Aura template, you can customize a store’s order page or list of orders more effectively if you see real data in Experience Builder.
products:
  - Commerce
  - B2B Commerce
release: "264"
---
# Use Real Data to Customize the Order Summary Pages in B2B Commerce Aura

If you have a B2B store created with the Aura template, you can customize a store’s order page or list of orders more effectively if you see real data in Experience Builder.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=commerce.comm_editions.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=commerce.comm_what_product.htm&language=en_US)

1. In the navigation sidebar, select a store from the **Store** dropdown.
2. Select **Website Design**, and then click **Experience Builder**.
3. Get the record ID of the account with the order data that you want to view.
    
    To get the Account record ID, navigate to the account, and copy the ID from the URL.
4. In Experience Builder, go to the **Order Summary List** page.
5. To show Order List component properties, click the component.
6. In the Account ID field, enter the Account record ID.
    
    The Order List component now shows all orders placed by that account.
7. (Optional) To view an order from that account, click **Preview** and select the order to preview.
8. Click **Back to Builder**, and customize the page with the selected list or order in view.

#### See Also

- [Use Experience Builder to Design a Commerce Store](https://help.salesforce.com/s/articleView?id=commerce.comm_experience_builder.htm&release=264.0.0&type=5 "Use Experience Builder for advanced design tasks, such as configuring store components, pages, or navigation. With Experience Builder, you can make the Commerce Store template yours by dragging components onto your page and customizing properties. Use the Commerce Store template to create B2B stores. You can add images and styles to your stores to create a unique experience for your customers. You can also add markup to the head of every page.")