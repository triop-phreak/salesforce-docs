---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2641a9ca872472a49cab5b3fa0408277c6e6c10cee123e8a39446a8418d1f96b
title: Create your Consumer Goods Cloud for Service App
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/cg_admin_task_create_your_consumer_goods_cloud_service_app.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.cg_admin_task_create_your_consumer_goods_cloud_service_app.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3dc878f77126a779004fc2680c5d405c45928d473155f0c9787c68984679a740
description: Create apps with your Consumer Goods Cloud for Service app by assigning color and incorporating your company branding. Configure utility items, navigation rules, and assign user profiles to your app. You can always edit your app at any time.
products:
  - Consumer Goods
release: "264"
---
# Create your Consumer Goods Cloud for Service App

Create apps with your Consumer Goods Cloud for Service app by assigning color and incorporating your company branding. Configure utility items, navigation rules, and assign user profiles to your app. You can always edit your app at any time.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions that have Consumer Goods Cloud for Service and Consumer Goods Cloud for Sales and Service is enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d31314e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d31314e63 ">To view apps:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d31314e63 ">View Setup and Configuration</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d31314e63 ">To manage apps:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d31314e63 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter App manager, and then select **App Manager**.
2. Click **New Lightning App**, and go through the New Lightning App wizard.
3. On the App Details and Branding page, give your app a name and description, set its primary branding color, and add a logo.
    
    ![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_admin-264-0-0-production-enus/d2d6585b-a6be-4e90-b3bc-25cae53ca5a6/images/icon_tip.png)
    
    Tip The app description displays alongside the icon in the App Launcher. Make the description meaningful to your users.
4. On the App Options page:
    1. To define the app navigation style, select **Console navigation**.
    2. To define the supported from factors, select **Desktop**.
    3. If you want to use the full set of Setup options, select **Setup**.
5. On the Utility Bar page, search for and select **Open CTI Softphone** and click **Add Utility Item**.
6. On the Navigation Rules page, determine how you want records to open in your console app. Choose an object and decide whether it opens as a workspace tab or as a subtab of a related record.
7. On the Assign to User Profiles page, select **CGCloud\_User\_Profile** and **System Administrator** profiles to access the app.
8. Save your work.