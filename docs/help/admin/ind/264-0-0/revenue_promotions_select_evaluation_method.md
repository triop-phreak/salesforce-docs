---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 909bc7c9d4eaca70ad071f2ffeb3b7e3a149da839733fc2c5ed02fec3e8bdb2b
title: Configure How to Handle Multiple Promotions in Revenue Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/revenue_promotions_select_evaluation_method.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.revenue_promotions_select_evaluation_method.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fd1ec4d5099e162d97c28ac4af84bd924cba2b8a45e9c0b360fa1bd0743886dc
description: Set how multiple eligible promotions interact so rewards align with your business goal.
products:
  - Revenue Cloud
release: "264"
---
# Configure How to Handle Multiple Promotions in Revenue Cloud

Set how multiple eligible promotions interact so rewards align with your business goal.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of Revenue Cloud with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;release=264.0.0&amp;type=5" title="Your Revenue Cloud license determines the functional areas, solutions, and Billing features available in your Salesforce org.">the Revenue Cloud Advanced license</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d77389e86">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d77389e86 ">To select a promotion evaluation method:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d77389e86 ">Promotion Designer</td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select **Promotions & Offers**.
2. Click **Configure Evaluation and Execution**.
3. In the section for your Revenue Cloud rule library, click **Configure**.
4. Click ![ALT: Show menu](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/qoc/qocal_show_menu_button.jpg) for Line Rewards, and select **Select Evaluation Method**.
    
    Revenue Cloud doesn’t support Cross Line Rewards and Cart Rewards.
5. Select **Stacked** or **First Eligible Promotion**.
6. Save your changes.