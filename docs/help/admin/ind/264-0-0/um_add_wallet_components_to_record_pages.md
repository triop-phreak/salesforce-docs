---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f635386b975f891e99ee0cd2dbc1d2c83ca04c1a0e50456a8fe8e5f1acd718ca
title: Add Wallet Components to Record Pages
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/um_add_wallet_components_to_record_pages.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.um_add_wallet_components_to_record_pages.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ec87dc9a7f9b6ab5d0a4193337393de7740d1dc4b170fa95a54043ca47261f6d
description: Configure record layouts in Experience Cloud to show wallet balances, usage, and entitlement data for your customers.
products:
  - Revenue Cloud
release: "264"
---
# Add Wallet Components to Record Pages

Configure record layouts in Experience Cloud to show wallet balances, usage, and entitlement data for your customers.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;type=5&amp;language=en_US" target="_blank">the Revenue Cloud Billing license</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d80714e74">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d80714e74 ">To view the wallet dashboard:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d80714e74 ">Wallet Management User</td>

          </tr>
        </tbody>
      </table>

1. In Setup, find and select **All Sites**.
2. In the **Action** column for your site, click **Builder**.
3. In Experience Cloud Builder, click the **Pages** in the top toolbar, and then click **New Page**.
4. Click **Object Pages**, select **Usage Entitlement Bucket** from the list, and then click **Create**.
5. Drag the Wallet Statement component to the Usage Entitlement Bucket page.
6. Add components to other pages:
    1. From **Pages** and select **Account**, **Asset**, **Contract**, and **Binding Object** detail pages.
    2. Drag the **Wallet Details** component and add it to each page.
7. Save and activate the Usage Entitlement Bucket page.