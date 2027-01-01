---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 637e9460518b552288c68b8d499ac26a6064389469eacc26f52132974a779e29
title: Set Up Your Accounts, Contacts, and Locations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/admin_intelligent_sales_accounts.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.admin_intelligent_sales_accounts.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f6192cd4f54f80d84f095c41e1fb0cafd977d409307a830db5423d7958f714b9
description: The hospital accounts your organization deals with is the first set of information you add to the Intelligent Sales data model. After you add an account, you add contacts your reps meet with when they visit that account. Then you can add the accounts’ locations.
products:
  - Life Sciences
release: "264"
---
# Set Up Your Accounts, Contacts, and Locations

The hospital accounts your organization deals with is the first set of information you add to the Intelligent Sales data model. After you add an account, you add contacts your reps meet with when they visit that account. Then you can add the accounts’ locations.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health Cloud
                or Life Sciences Cloud</p>
            </td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d145810e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d145810e66 ">To add accounts:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d145810e66 ">Create on account</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d145810e66 ">To add contacts:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d145810e66 ">Create on contact</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d145810e66 ">To add a location to an account:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d145810e66 ">Read on product fulfillment location</td>

          </tr>
        </tbody>
      </table>

1. Add an account.
    1. From the App Launcher, go to Accounts and click **New**.
    2. Select **Business** record type and click Next.
    3. Enter the account name and other relevant information.
    4. Save your changes.
2. Add a contact to your account.
    1. Go to the Related tab of your account page.
    2. In the Contacts section, click **New**.
    3. Enter the contact’s name and other relevant information.
    4. Save your changes.
3. Add a location for your account.
    
    This location is tied to your account in the Product Fulfillment Location object.
    
    1. From the App Launcher, go to Locations and click **New**.
    2. Enter a location name, location type, and other relevant information. To enter a new address, save the location and then edit the location record to add the address. You're required to enter the location in the Parent field of the address record.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)
        
        Note To also use this account location as a consigned inventory location, select **Inventory Location**.
    3. Save your changes.