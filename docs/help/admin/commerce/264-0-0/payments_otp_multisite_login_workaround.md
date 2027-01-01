---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ee51b0efc81ffb77e01919d75d4118cc76b1fbbbb10409a6c34e5d6de73a5414
title: Send a One-Time Password to Any Store on the Same Org
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/payments_otp_multisite_login_workaround.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.payments_otp_multisite_login_workaround.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d143f39c86413a9f14eefc04a10a173c0a8ebc079979151b13c44e3fc71f3e02
description: For a registered customer to use one-click checkout, they must receive a one-time password. A customer can register only one time with an org, regardless of whether the org is hosting more than one store. To send a one-time password for any store on the same org, share the shopper profile with each store.
products:
  - Salesforce Payments
  - Commerce
release: "264"
---
# Send a One-Time Password to Any Store on the Same Org

For a registered customer to use one-click checkout, they must receive a one-time password. A customer can register only one time with an org, regardless of whether the org is hosting more than one store. To send a one-time password for any store on the same org, share the shopper profile with each store.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=commerce.payments_editions.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d3504e57">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d3504e57 ">To customize an Experience Cloud site:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d3504e57 ">
              <ul>
                <li>Be a member of the site AND Create and Set Up Experiences<p>OR</p>
                </li>

                <li>Be a member of the site, AND an experience admin, publisher, or builder in
                  that site AND View Setup and Configuration.</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

1. At the top of the page, click ![Setup](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-payments-264-0-0-production-enus/11db33f9-98be-47cb-bbd9-0abfa64688df/payments/images/comm_setup_icon_no_border.png) and select **Setup**.
2. In the Quick Find box, find and select **All Sites**.
3. For the site associated with your store, click **Workspaces** and select **Administration**.
4. Click **Members**, and add the Shopper Profile to the site's Selected Profiles list.
5. Repeat these steps so all sites on the org can generate a one-time password.

#### See Also

- [One-Click Checkout for Faster Transactions](https://help.salesforce.com/s/articleView?id=commerce.payments_oneclickcheckout_intro.htm&language=en_US)