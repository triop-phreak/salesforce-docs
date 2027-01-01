---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6476eb56a49b33f1354f101967f30fdc83e50363f9be316a3014d1ac415ada5b
title: Create Quotes for a New or Existing Customer
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_create_quotes_for_a_new_or_existing_customer_with_a_single_site.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_create_quotes_for_a_new_or_existing_customer_with_a_single_site.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 82792a2c104a07498a07f6819e3847304047200b475f4e19a30483022b55fdcd
description: When a customer contacts you, search for their account by using their email address. If you don’t find any account, capture the new customer's details and quote information. Review and edit the customer's details as needed. Browse catalogs, add products, and save the quote. Optionally provide billing details for the quote.
products:
  - Communications
release: "264"
---
# Create Quotes for a New or Existing Customer

When a customer contacts you, search for their account by using their email address. If you don’t find any account, capture the new customer's details and quote information. Review and edit the customer's details as needed. Browse catalogs, add products, and save the quote. Optionally provide billing details for the quote.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer </strong>Editions with Communications Cloud Advanced</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d37396e53">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d37396e53 ">To create a quote:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d37396e53 ">
              <p>Manage Revenue Cloud</p>
              <p>AND</p>
              <p>Revenue Cloud for Communications
                Features</p>
              <p>OR</p>
              <p style="margin-bottom:0;">CME Sales Features</p>
            </td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select **Revenue Cloud for Communications**.
2. On the Home tab, enter the customer's account name to check whether an account already exists.
3. If an account is found, click **Continue**.
4. If no account is found, click **New Onboarding**.
5. Enter customer and quote details.
6. Click **Save** to save details to Account, Contact and Quote entities, and then click **Next**.
7. Validate the site details, and edit them if required:
    1. From the actions menu of the site, select **Edit Address**.
    2. Modify the details.
    3. Save your changes.
8. Click **Next**.
9. Select a catalog, and then click **Next**.
10. Select the products that you want to assign to the site, and then click **Add** for each product.
11. Click **Save Quote**, and then click **Next**.
12. If needed, enter the billing information, and then click **Next**.
13. Review the quote summary.
14. To go to the quote record page, click **Go To Quote Page**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/images/icon_note.png)
    
    Note For information on how to add more locations and products to this quote, see [Add Multiple Locations to New and Existing Quotes and Orders](https://help.salesforce.com/s/articleView?id=ind.comms_add_multiple_locations_to_new_and_existing_quotes_and_orders.htm&release=264.0.0&type=5 "After you create a quote, the next step is to add locations to the quote or order. Add locations by uploading a CSV file with the location data. Alternatively, add locations by selecting service accounts, or by manually entering new location details.").