---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ca47c159c99a1f148352cea8bda85c6da0773fbaac65494e7120b0771ddf39e6
title: Set Field-Level Security and Read Access for Buyers
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/comm_subscriptions_fieldlevelsecurity.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.comm_subscriptions_fieldlevelsecurity.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 945c0a1be4eaf24c5195b92b6564673915e9727842deafab1f36bcaa02b12927
description: Define what level of access buyers have for subscription-related fields in your B2B store.
products:
  - Commerce
  - B2B Commerce
release: "264"
---
# Set Field-Level Security and Read Access for Buyers

Define what level of access buyers have for subscription-related fields in your B2B store.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong> and <strong>Developer</strong> editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: B2B Commerce</td></tr></tbody></table>

These are the field-level permissions a buyer needs in order to purchase subscription-based products.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d68880e83">Object Name</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d68880e86">Field Name</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d68880e89">Security Settings</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Object Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d68880e83 ">Asset</td>

            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d68880e86 ">
              <ul>
                <li>Current Quantity</li>

                <li>Sales Store</li>

              </ul>
            </td>

            <td data-label="Security Settings" class="slds-cell-wrap" style="vertical-align:top;" headers="d68880e89 ">Visible</td>

          </tr>
          <tr class="">
            <td data-label="Object Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d68880e83 ">Order</td>

            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d68880e86 ">
              <ul>
                <li>Payment Term</li>

              </ul>
            </td>

            <td data-label="Security Settings" class="slds-cell-wrap" style="vertical-align:top;" headers="d68880e89 ">Visible</td>

          </tr>
          <tr class="">
            <td data-label="Object Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d68880e83 ">Order Product</td>

            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d68880e86 ">
              <ul>
                <li>Billing Treatment</li>

                <li>Net Unit Price</li>

                <li>Product Selling Model</li>

                <li>Subscription Term</li>

              </ul>
            </td>

            <td data-label="Security Settings" class="slds-cell-wrap" style="vertical-align:top;" headers="d68880e89 ">Visible</td>

          </tr>
          <tr class="">
            <td data-label="Object Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d68880e83 ">Product</td>

            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d68880e86 ">Is Assetizable</td>

            <td data-label="Security Settings" class="slds-cell-wrap" style="vertical-align:top;" headers="d68880e89 ">Visible</td>

          </tr>
        </tbody>
      </table>

Watch the video to help you set field-level security and read access for buyers.

If you can’t watch the video in full screen, open the video on a new tab: [Set Field-Level Security and Read Access for Buyers](https://play.vidyard.com/Ch7FVdYHFYtiP578dzahTs).

1. At the top of the page, click ![Settings icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-comm-264-0-0-production-enus/fa660a05-e477-46db-948b-d752c8e48b3f/comm/images/comm_setup_icon_no_border.png) and select **Setup**.
2. Select Object Manager, and in the Quick Find box, enter and select the object for which you want to set field-level security.
3. Go to **Fields & Relationships**.
4. Select the field for which you want to set the security level.
5. Click **Set Field-Level Security**.
6. Select Visible or Read-Only or both for the buyer profile.
7. Save your changes.
8. At the top of the page, click ![Settings icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-comm-264-0-0-production-enus/fa660a05-e477-46db-948b-d752c8e48b3f/comm/images/comm_setup_icon_no_border.png) and select **Setup**.
9. In the Quick Find box, enter and select **Profiles**.
10. Select the buyer profile.
11. Click **Edit**.
12. Under Standard Object Permissions, select **Read** for Assets.
    
    Repeat this step for Product Selling Models.
13. Save your changes.