---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f359347be84e22d51c5d8e9f2c9020aa89cf64ddc8c54ced6a8fab4755359376
title: Configure Trade Calendar and Account Plan Views
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_configure_trade_calendar_acct_plan_views.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_configure_trade_calendar_acct_plan_views.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7c73de730f7284e61994d2041c859459d6d6b0c0562088f173713d59a3f988da
description: For each sales organisation, show relevant promotion phases and product selection options in the trade calendar and account plan views.
products:
  - Consumer Goods
release: "264"
---
# Configure Trade Calendar and Account Plan Views

For each sales organisation, show relevant promotion phases and product selection options in the trade calendar and account plan views.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, <strong>Einstein 1</strong>, and <strong>Agentforce 1</strong> Editions with Consumer Goods Cloud Trade Promotion Management</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d20081e74">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d20081e74 ">To create sales organizations:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d20081e74 ">CGCloud Business Admin</td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select **Sales Organization**.
2. Click a sales organization.
3. In the Trade Calendar Settings:
    1. Select the promotion phases to show in the trade calendar and account plan views.
    2. Add products to your trade calendar and account plan views by using either the Dynamic or Static method. The Dynamic method automatically adds products based on predefined criteria, while the Static method requires you to manually add a fixed list of products. If you don't select an option, both methods are available.
    3. Set **Dynamic Product Filter Controls** to **Enabled**, or leave it blank, to keep the include and exclude checkboxes in the dynamic product filter.
        
        Set it to **Disabled** to remove those checkboxes when **Product Definition Policy** includes **Dynamic**. If the **Product Definition Policy** is blank, it also includes dynamic products, so **Disabled** removes the checkboxes. Products that were already excluded remain excluded. Checkboxes in the **Add Fixed Products** window remain available. A promotion uses the **Dynamic Product Filter Controls** setting from its promotion template.
4. Save your changes.
5. From the App Launcher, find and select **SF Data Sync**.
6. Select the Sales Organisation object and click **Sync**.