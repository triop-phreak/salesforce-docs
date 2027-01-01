---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bf7dcec3cea12f90a9df72c8f6bb68acaddb51fdcbda8d0519bca5d86e6c6192
title: Set Up Quotes in B2B Stores
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/comm_setup_request_for_quote.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.comm_setup_request_for_quote.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6e983dbd1c4d1ba92baa9b26265f640af2009c510a7fc8db78862b4f658fbf6a
description: Configure your store so that buyers can request quotes from the cart and track quote statuses.
products:
  - Commerce
  - B2B Commerce
release: "264"
---
# Set Up Quotes in B2B Stores

Configure your store so that buyers can request quotes from the cart and track quote statuses.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=commerce.comm_editions.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=commerce.comm_what_product.htm&language=en_US)

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-comm-264-0-0-production-enus/fa660a05-e477-46db-948b-d752c8e48b3f/images/icon_important.png)

Important If you use Revenue Cloud, complete the Quotes setup in Revenue Cloud first. Incomplete configuration can cause operational errors in quote management. See [Foundational Setup for Quotes](https://help.salesforce.com/s/articleView?id=ind.qocal_foundational_setup_for_quotes_and_orders.htm&language=en_US).

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-comm-264-0-0-production-enus/fa660a05-e477-46db-948b-d752c8e48b3f/images/icon_important.png)

Important If you use Revenue Cloud, turn on subscriptions, and assign the **Product Catalog Management Viewer** permission set to buyers so they can access products, catalogs, and Product Discovery components. See [Enable Advanced Pricing and Subscriptions in Your B2B Store](https://help.salesforce.com/s/articleView?id=commerce.comm_subscriptions_enablesalesforcepricing.htm&release=264.0.0&type=5 "Use Advanced Pricing for Commerce Powered by Revenue Cloud to define subscription pricing and bundle pricing. When Commerce Subscriptions and Advanced Pricing are enabled, all products (both subscription and non-subscription) are priced using Advanced Pricing for Commerce Powered by Revenue Cloud.") and [Guidelines for Assigning Permission Sets](https://help.salesforce.com/s/articleView?id=commerce.comm_perm_set_guidelines.htm&language=en_US).

1. From Setup, in the Quick Find box, enter Quotes Settings, and then select **Quotes Settings**.
2. Deselect **Disable Quotes**.
3. To enable notes on quotes, from Setup, in the Quick Find box, find and select **Notes Settings**, and enable the setting.
4. From Setup, go to **Object Manager** and select the **Quote** object.
5. Select **Page Layouts**, then select the layout you use for quotes.
6. In the **Related Lists** section, drag **Notes** to the layout and save your changes.
    
    ![Quote object page layout showing the Notes related list](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-comm-264-0-0-production-enus/fa660a05-e477-46db-948b-d752c8e48b3f/comm/images/b2b_comm_quote_object.png)
    
    The Notes section appears by default on the Quote Details page of the store. The Notes section shows comments that buyers and sales rep add when requesting, renegotiating, or declining a quote.
7. From the App Launcher, find and select **Commerce**.
8. Select your store, and then open **Experience Builder**.
9. On the **Cart** page, drag the **Request Quote** component from the Components panel to the page area.
    
    For new stores, the Cart page includes the Request Quote button by default. Admins setting up new stores can skip this step.
10. Select the **Request Quote** component. In the property editor, configure the quote submission form fields, such as Title and Description. Add custom fields to capture the specific information your sales team requires.
    
    ![Request Quote component property editor showing Title and Description fields](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-comm-264-0-0-production-enus/fa660a05-e477-46db-948b-d752c8e48b3f/comm/images/b2b_comm_request_quote_component.png)
11. Customize the components on the **Quote List**, **Quote Confirmation**, and **Quote Details** pages.
    
    For subscriptions, the quote shows the product selling model and the subscription term.
12. Select the **Quote Summary Details** page. Drag these components to the page: **Accept Quote & Buy**, **Copy Quote to Cart**, **Renegotiate or Decline Quote**.
    
    Alternatively, delete and reinsert the **Quote Summary Layout** component. This component includes all required elements in the correct layout.
    
    ![Quote Summary Details page showing Accept Quote and Buy, Copy Quote to Cart, and Renegotiate or Decline Quote components](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-comm-264-0-0-production-enus/fa660a05-e477-46db-948b-d752c8e48b3f/comm/images/b2b_comm_quote_summary_layout.png)
    
    For new stores, the Quote Summary Details page includes these components by default. Admins setting up new stores can skip this step.
13. Select the **Product** page. Drag the **Request Quote for Product** component so that buyers can request quotes from the Product Details page.
    
    For new stores, the Product page includes the Request Quote for Product component by default. Admins setting up new stores can skip this step.
14. Select the **Subscriptions** page, and then select the **Subscription Card** component.
15. To display an indicator for subscriptions created from quotes, select **Show quoted subscription indicator**, and optionally customize its label.
    
    ![Subscription Card component property editor showing the Show quoted subscription indicator option and the Quoted Subscription Label Text field](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-comm-264-0-0-production-enus/fa660a05-e477-46db-948b-d752c8e48b3f/comm/images/b2b_comm_quoted_subscription.png)
16. Publish the store.

To choose which stages are visible to buyers, modify the Status picklist values on the Quote object. The Request for Quote feature requires the Draft, Approved, Rejected, and Accepted values. Don't deactivate these values, though you can modify their labels.

#### See Also

- [Add or Edit Picklist Value](https://help.salesforce.com/s/articleView?id=platform.updating_picklists.htm&language=en_US)
- [Quote Fields](https://help.salesforce.com/s/articleView?id=sales.quotes_fields.htm&language=en_US)
- [Set Up Quotes in Sales Cloud](https://help.salesforce.com/s/articleView?id=sales.quotes_enable.htm&language=en_US)
- [Set Up Quote Features in Revenue Cloud](https://help.salesforce.com/s/articleView?id=ind.qocal_set_up_quote_features.htm&language=en_US)