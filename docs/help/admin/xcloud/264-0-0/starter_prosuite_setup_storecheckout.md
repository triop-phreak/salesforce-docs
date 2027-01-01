---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b5f9e2681e3b82a796182aa0665c64f0df89e6141d58d32378a873cd8168cf67
title: Configure Store Checkout
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/starter_prosuite_setup_storecheckout.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.starter_prosuite_setup_storecheckout.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: edd1f812598eca0d3a38c7f2f61da983ea62a19f22277ecc875b84568d034256
description: Add checkout functionality to your store, including payment, shipping, and tax calculation services. By default, a new D2C store uses Managed Checkout, which includes smart store defaults for a streamlined checkout setup. A default shipping profile based on your store location and currency settings is automatically configured for you. You can change your profile and rates at any time.
products:
  - Cross Cloud
release: "264"
---
# Configure Store Checkout

Add checkout functionality to your store, including payment, shipping, and tax calculation services. By default, a new D2C store uses Managed Checkout, which includes smart store defaults for a streamlined checkout setup. A default shipping profile based on your store location and currency settings is automatically configured for you. You can change your profile and rates at any time.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Starter</strong> and <strong>Pro Suite</strong> Editions.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d15235e56">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d15235e56 ">To set up or edit an online store:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d15235e56 ">Commerce Admin or Commerce Starter App</td>
          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-easy-264-0-0-production-enus/7638e939-fc89-49c3-8082-595abccf7b47/images/icon_note.png)

Note Setup steps for store checkout configuration can vary depending on whether you have a merchant account with Stripe.

1. From the Commerce app, select the **Store** tab.
2. From the Setup Assistant, select **Set up checkout.**
3. If you haven’t set up a merchant account yet, select **Activate a Merchant Account.**
4. Read the terms and conditions and confirm by selecting **Agree and Enable.**
5. Select **Complete Setup.**
6. Select **Add Information.**
7. Follow the guided setup to complete your Stripe merchant account. Credit cards are the default payment method for the merchant account, but you can add more payment methods during setup. You can also enable manual capture of payments.
8. To set up payment methods accepted by your store, select **Add Payment Methods.**
9. To set up your store’s tax service, select **Add a default tax category.** Your store’s tax category associates your products with the correct tax rates.
10. Review your shipping profile. The shipping profile is based on your store’s default settings. To set up different shipping zones and the rates that you want to offer, select **Manage Shipping.**