---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9a797a8a540ae33179e553a65a75f1f484e41c36456dc0273a5c244798326d30
title: Access Customer 360 in Point of Sale
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_pos_reports_customer_360.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_pos_reports_customer_360.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5da83a696225a6f8ee9651327cb98908e9b0a9bf8c83b0b8519f1ab4635d2697
description: Use Customer 360° to see all the information about a customer that the merchant handles. This includes customer information and their history with your brand, past orders, items saved in the cart, loyalty details, and more.
products:
  - Commerce
release: "264"
---
# Access Customer 360 in Point of Sale

Use Customer 360° to see all the information about a customer that the merchant handles. This includes customer information and their history with your brand, past orders, items saved in the cart, loyalty details, and more.

Prerequisites

- Modern POS App Build: 5.8.2 or greater
- Platform Support: iPhone & iPad
- Offline Support: no

## Creating Clienteling Layout in Point of Sale CMS

1. Go to **Layouts > Layout Pages**.
2. Select **Add From Template**.
3. Select a template based on the platform:
    1. "**Clienteling profile - iPad**"
    2. "**Clienteling profile - iPhone**"
4. After you make the choice and select the font, the landing page shows the default template. This default layout is editable. The various selections and the placement can change or be removed as needed. You can also add new inline deep links as well.

## View Available Deep Links

The table provides a list of available deep links that can be configured within the Customer's 360° Profile layout. Deep links marked as "**Yes**" under the Default column are considered defaults, indicating that they are preconfigured on the Clienteling Profile layout.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
          <colgroup>
            <col style="width:33.33333333333333%">
            <col style="width:33.33333333333333%">
            <col style="width:33.33333333333333%">
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d79026e161">Deep Link</th>
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d79026e164">Description</th>
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d79026e167">Default</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="Deep Link" class="slds-cell-wrap" style="vertical-align:top;" headers="d79026e161 ">Quiz</td>

              <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d79026e164 ">
                <p>Displays a quiz for gathering the customer's preferences</p>
                <p style="margin-bottom:0;">While the Preference icon is a default feature on the Clienteling layout, configuring it
                  with the Quiz deep link is necessary. This configuration enables the selection of the
                  specific type of quiz to show.</p>
              </td>

              <td data-label="Default" class="slds-cell-wrap" style="vertical-align:top;" headers="d79026e167 ">Yes</td>

            </tr>
            <tr class="">
              <td data-label="Deep Link" class="slds-cell-wrap" style="vertical-align:top;" headers="d79026e161 ">Create Note for Client</td>

              <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d79026e164 ">Displays a window for entering notes of the customer</td>

              <td data-label="Default" class="slds-cell-wrap" style="vertical-align:top;" headers="d79026e167 ">Yes</td>

            </tr>
            <tr class="">
              <td data-label="Deep Link" class="slds-cell-wrap" style="vertical-align:top;" headers="d79026e161 ">Add Customer to Black Book</td>

              <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d79026e164 ">Adds the customer to the store associate's Black Book</td>

              <td data-label="Default" class="slds-cell-wrap" style="vertical-align:top;" headers="d79026e167 ">Yes</td>

            </tr>
            <tr class="">
              <td data-label="Deep Link" class="slds-cell-wrap" style="vertical-align:top;" headers="d79026e161 ">Wishlist</td>

              <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d79026e164 ">Displays a carousel of the customer's favorite items. Items are favorited via the
                product catalog by tapping the heart.</td>

              <td data-label="Default" class="slds-cell-wrap" style="vertical-align:top;" headers="d79026e167 ">Yes</td>

            </tr>
            <tr class="">
              <td data-label="Deep Link" class="slds-cell-wrap" style="vertical-align:top;" headers="d79026e161 ">Cart Products</td>

              <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d79026e164 ">Displays a carousel of the customer's cart items</td>

              <td data-label="Default" class="slds-cell-wrap" style="vertical-align:top;" headers="d79026e167 ">Yes</td>

            </tr>
            <tr class="">
              <td data-label="Deep Link" class="slds-cell-wrap" style="vertical-align:top;" headers="d79026e161 ">My Closet Products</td>

              <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d79026e164 ">Displays a carousel of the customer's previous purchases</td>

              <td data-label="Default" class="slds-cell-wrap" style="vertical-align:top;" headers="d79026e167 ">Yes</td>

            </tr>
            <tr class="">
              <td data-label="Deep Link" class="slds-cell-wrap" style="vertical-align:top;" headers="d79026e161 ">Order History</td>

              <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d79026e164 ">Displays a carousel of the customer's past orders</td>

              <td data-label="Default" class="slds-cell-wrap" style="vertical-align:top;" headers="d79026e167 ">Yes</td>

            </tr>
            <tr class="">
              <td data-label="Deep Link" class="slds-cell-wrap" style="vertical-align:top;" headers="d79026e161 ">Client Notes</td>

              <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d79026e164 ">Displays a carousel of notes left by previous associates in the customer’s
                profile</td>

              <td data-label="Default" class="slds-cell-wrap" style="vertical-align:top;" headers="d79026e167 ">Yes</td>

            </tr>
            <tr class="">
              <td data-label="Deep Link" class="slds-cell-wrap" style="vertical-align:top;" headers="d79026e161 ">Saved Carts</td>

              <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d79026e164 ">Displays a carousel of the customer's saved or suspended carts</td>

              <td data-label="Default" class="slds-cell-wrap" style="vertical-align:top;" headers="d79026e167 ">Yes</td>

            </tr>
            <tr class="">
              <td data-label="Deep Link" class="slds-cell-wrap" style="vertical-align:top;" headers="d79026e161 ">Show Redeemable Rewards</td>

              <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d79026e164 ">Displays customer's redeemable rewards. Additional loyalty can be configured and
                displayed via Print Tags. <a href="https://help.salesforce.com/s/articleView?id=commerce.rt_pos_clienteling_loyalty_overview.htm&amp;release=264.0.0&amp;type=5" title="Point of Sale supports loyalty integration. This integration facilitates the search for loyalty customers within the app, and shows and applies available rewards to the cart."><u>Learn More</u></a></td>

              <td data-label="Default" class="slds-cell-wrap" style="vertical-align:top;" headers="d79026e167 ">No</td>

            </tr>
          </tbody>
        </table>

## Assigning Clienteling Layout

Assign the Clienteling layout to an app config to show it on the POS app.

1. Go to **Apps > All**.
2. Edit the app configuration you want to have the layout.
3. Go to **Modules > Clienteling** | **.**
4. Under **Clienteling Profile Layout**, select the layout you've previously created.

## View Customer 360 in the POS App

After you've configured CMS for Customer 360, relaunch the POS app. Tap on the **Clienteling deep link** and log in as a customer. You'll be shown the customer profile which includes this information:

- **Name**: the name of the customer.
- **Add Notes**: Add notes and store important information about your customer.
- **Add to Black Book**: The Black Book feature allows associates to track their customers easily.
- **Customer Reviews**: See reviews the customer has given on a product.
- **Order on Behalf**: Associates can order for the customer.
- ![Customer 360 as seen in the POS app.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_pos_reports_customer_360_pos_app.png)

## Known Issues and Restrictions

If **Save Address to User's Profile (App > Modules > Cart)** is set to "**Always Save Address**" then the customer's profile address is linked to the shipping address in the cart. Every time a shipping address is added to the cart, it also updates the customer's profile address as well.