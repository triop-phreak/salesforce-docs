---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 66afb0d469a185e12729c6e7dc235856d834691305549d0d151fbe69b9632823
title: Configuring Shipping Labels for the Store Fulfillment App
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/om_shipping_labels_for_store_fulfillment_app.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.om_shipping_labels_for_store_fulfillment_app.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2c313094029481c531404bcc28e72c17fc2ad572d70967484f6bf76a9a324ec9
description: To let store associates view and print shipping labels for a packed order, configure the logic for the app. If the logic isn’t configured, the labels don’t show, and store associates see an empty page. The Store Fulfillment app contains placeholder logic to facilitate creating shipping labels.
products:
  - Commerce
  - Salesforce Order Management
release: "264"
---
# Configuring Shipping Labels for the Store Fulfillment App

To let store associates view and print shipping labels for a packed order, configure the logic for the app. If the logic isn’t configured, the labels don’t show, and store associates see an empty page. The Store Fulfillment app contains placeholder logic to facilitate creating shipping labels.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=commerce.om_editions.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

The pack fulfillment order flow calls the logic. The flow has a packOrderScreen Lightning web component with a button that directs you to the printShippingLabels Visualforce page.

We recommend that you create a flow to generate shipping labels and then integrate this flow into the Visualforce page. The Visualforce page receives the fulfillment order ID as a recordID parameter.

If you’re using third-party APIs, either create an Apex class to call the APIs or call the classes directly in the Visualforce page. To call the classes in the Visualforce page, add a controller or call inside the flow as an Apex action.

After the data is received, it’s rendered directly in the Visualforce page.

After you’ve configured the shipping label Visualforce page, add it to the appropriate profiles, such as the PrintPickTicket profile.

#### See Also

- [Store Fulfillment App Setup](https://help.salesforce.com/s/articleView?id=commerce.om_store_fulfillment_application.htm&release=264.0.0&type=5 "The Store Fulfillment app provides guided workflows that walk store associates through the process of picking and packing each order. Store associates can indicate how much of each item they can fulfill and how much they can pack. They can also track the items that they can’t fulfill and the reasons for rejection. Access to the site is controlled using the Identity User license. After the Identity User license is configured, create accounts for your store associates and assign the license to them.")