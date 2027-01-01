---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 71be110910a807903765283d6832316eca9a96bf5f4d1c2d557d4f6ef36f4bb5
title: Add Territory Sales Data Tab to App Launcher
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_sales_data_setup_add_territory_sales_data_tab_to_app_launcher.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_sales_data_setup_add_territory_sales_data_tab_to_app_launcher.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8a8009c2fbeaf0a9e2bbd5eef5b5d3707803b5ddad6bb5d1fe547a825d8492f0
description: Make the Sales Data component available to your users by adding it as a tab in your app.
products:
  - Life Sciences
release: "264"
---
# Add Territory Sales Data Tab to App Launcher

Make the Sales Data component available to your users by adding it as a tab in your app.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d215401e68">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d215401e68 ">To view tab settings:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d215401e68 ">View Setup and Configuration</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d215401e68 ">To edit tab settings:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d215401e68 ">Manage Profiles and Permission Sets</td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, find and select **Profiles**.
2. Edit the profile that you want to add the custom tab to.
3. On the Profile Edit page, under Custom Tab Settings, enable the Sales Data tab.
    - To make the tab visible on the app’s navigation bar and available in the App Launcher, select **Default On**.
    - To make the tab available in the App Launcher, select **Default Off**. The tab doesn’t appear on the app’s navigation bar.
4. Save your changes.