---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bf621f0ceaa44f461cfae0dbf17ffce0e95df0033fe407c9fd0a47224bd8167f
title: Add Products and Licenses with the Your Account App
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/users_add_products_subscription_management.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.users_add_products_subscription_management.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 71062a7ae6cd5a7982649a793f216dfedfaa5e75fe031a1f2b0a4e253cb5e16d
description: Purchase new products and licenses for your Salesforce org using the Your Account app. Products are pieces of Salesforce functionality, such as Sales Cloud, Sales Dialer, or extra file storage.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Add Products and Licenses with the Your Account App

Purchase new products and licenses for your Salesforce org using the Your Account app. Products are pieces of Salesforce functionality, such as Sales Cloud, Sales Dialer, or extra file storage.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Starter</strong>, <strong>Pro Suite</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance,</strong> and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d17565e56">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d17565e56 ">To use the Your Account app:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d17565e56 ">Manage Billing or the Manage Subscriptions in Your Account: Identity User permission set</td>
          </tr>
        </tbody>
      </table>

To purchase new products or buy additional licenses and consumption-based resources:

1. Launch the [Your Account app](https://help.salesforce.com/s/articleView?id=xcloud.users_launch_subscription_mgmt.htm&release=264.0.0&type=5 "Open the Your Account app from one of these areas depending on your edition.").
2. Click **Browse & Buy**.
3. In the Product Catalog, select a contract.
    
    If users with a custom profile have the Product Catalog tab settings set to hidden or off, users can’t access the feature. See [View and Edit Tab Settings in Permission Sets](https://help.salesforce.com/s/articleView?id=platform.users_tab_visibility.htm&type=5&language=en_US).
4. To buy new products, select the **Shop Available Products** tab and find the product you want to buy. Some products have an information page with a product tour. The names of the products with information pages are links.
    
    ![Product card with blue title text highlighted](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/setup/images/your_account_product_information_card_view.png)
5. To buy additional licenses and consumption-based resources, select the **Manage Your Products** tab and find the product that you want to add.
    
    ![Product Catalog page](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/setup/images/your_account_product_catalog.png)
6. To specify the products that you want, select the quantity (1) and add to your cart (2).
    
    ![The Products page with selection made to purchase a product](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/setup/images/users_subscription_management_6.png)
    
    For Marketing Cloud Engagement product subscriptions you own, you select the quantity in a popup. See the example that follows.
    
    ![Options shown for a Marketing Cloud Additional Business Unit subscription](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/setup/images/users_add_products_subscription_mgmt_mktg_cloud.png)
7. Open your cart.
    
    ![Products page with the cart open](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/setup/images/youraccount_cart_management.png)
8. Review your order and enter promo codes if availble. Then click **Check Out**.
9. Review your payment and signature details:
    
    1. If you pay by credit card, review your order total (before tax) and agree to the Subscription Agreement.
    2. If you pay with a method other than a credit card, such as check, wire transfer, or direct debit, you don’t have payment information to review. You also don’t agree to a subscription agreement in this step.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_note.png)
    
    Note If you’re preparing a purchase that requires a different signer, you must use a payment method other than a credit card. You can [assign an approver to complete the process in Docusign](https://help.salesforce.com/s/articleView?id=xcloud.users_subscription_management_change_signer.htm&release=264.0.0&type=5 "If you prepare a purchase but need someone else to sign for it, you can pass the documents to another person to complete the signing process.").
10. Use either of these steps to proceed:
    1. If you pay by credit card, click **Place Order**.
    2. If you pay with a method other than a credit card, click **Order & Sign**. To sign for your order immediately, click **Sign Now** to open Docusign in a new window. To sign later, click **Sign Later** and complete the steps in the email sent by Docusign or [reassign to a different approver](https://help.salesforce.com/s/articleView?id=xcloud.users_subscription_management_change_signer.htm&release=264.0.0&type=5 "If you prepare a purchase but need someone else to sign for it, you can pass the documents to another person to complete the signing process.").
11. Your licenses are typically available within 45 minutes of purchase. To view your license:
    1. From Setup, in the Quick Find box, enter Company Information, and then select **Company Information**.
    2. See the User Licenses related list.
    3. If you don’t see your license after 45 minutes, contact Support.
12. To assign licenses to users:
    1. From Setup, in the Quick Find box, enter Users, and then select **Users**.
    2. Click **Edit** on the user’s record, or click **New User**.
    3. Select the license from the **User License** list.

- **[Find Your New Products and Licenses Purchased with the Your Account App](https://help.salesforce.com/s/articleView?id=xcloud.users_your_account_view_licenses_and_upgrades.htm&release=264.0.0&type=5)**  
    After you buy products or licenses in the Your Account app, locate them quickly so you can put them to work.

#### See Also

- [Get Support with the Your Account App](https://help.salesforce.com/s/articleView?id=xcloud.users_support_for_subscription_management.htm&release=264.0.0&type=5 "Ask product questions, manage billing, get technical support, and send us feedback, all from the Your Account app. Find these contact options on the app’s home page.")