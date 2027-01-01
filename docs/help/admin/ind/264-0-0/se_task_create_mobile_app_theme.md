---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0ea32bf3b509b0af0f17296f7de33da8bd57200cead0662909fe70f9f99f6b33
title: Create a Mobile App Theme
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/se_task_create_mobile_app_theme.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.se_task_create_mobile_app_theme.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3b7bbb25d60f00ba7708b5c3ac6fe6d684e9119baddcf429c1ef5dd4a7f0629f
description: Create a mobile app theme by cloning an existing theme or building one manually, then configure its components, colors, and buttons.
products:
  - Consumer Goods
release: "264"
---
# Create a Mobile App Theme

Create a mobile app theme by cloning an existing theme or building one manually, then configure its components, colors, and buttons.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience </p>
              <p style="margin-bottom:0;">Available in: <strong>Agentforce 1</strong>, <strong>Einstein 1</strong>, <strong>Enterprise</strong>, and
                <strong>Unlimited</strong> editions with Consumer Goods
                Cloud Retail Execution and Agentforce for Consumer Goods Cloud add-on
                licenses.
              </p>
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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d1991e68">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d1991e68 ">To create a mobile app theme:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d1991e68 ">CGCloud Business Admin</td>

          </tr>
        </tbody>
      </table>

1. 1\. From the App Launcher, find and select **Sync Management**.
2. Click **Mobile App Themes**.
3. Click **New**.
4. Enter a name and description for the theme.
5. To make the theme a default, select **Default**.
6. To define a language-specific label, click **Add Label**, select a language, and enter the label.
7. To attach a theming .zip file to the mobile theme, click **Choose File**, select a file, and then click **Open**.
    
    The theming .zip file contains all the image icons used by the mobile app.
8. Save your changes.
9. To create a color or button macro:
    1. Click the Colors or the Buttons tab.
    2. Enter a name and description for the color macro.
    3. Click ![3\_dots\_icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_sync_mgmt-264-0-0-production-enus/dad5ce71-da84-4729-a755-bf10a3807f79/consumer_goods_retail_sync_mgmt/images/3_dots_icon.png), choose a color from the color palette.
    4. Save your changes.
10. To add a component, perform one of these actions.
    - To create a component, click the Components tab, click **New**, enter a name, and then save your changes.
    - To import a component, click the Components tab, click **Import**, click **Upload Files**, select a file, and click **Import**.
11. To add a mobile app theme component setting:
    1. Click ![3\_dots\_icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_sync_mgmt-264-0-0-production-enus/dad5ce71-da84-4729-a755-bf10a3807f79/consumer_goods_retail_sync_mgmt/images/3_dots_icon.png) in the Settings column for a component.
    2. Click **New**.
    3. Enter a name and description for the setting.
    4. Click ![3 dots](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_sync_mgmt-264-0-0-production-enus/dad5ce71-da84-4729-a755-bf10a3807f79/consumer_goods_retail_sync_mgmt/images/3_dots_icon.png), choose a color from the color palette.
    5. Save your changes,

- **[Common Errors While Importing Mobile App Theme Components](https://help.salesforce.com/s/articleView?id=ind.se_concept_errors_importing_mob_app_theme_components.htm&release=264.0.0&type=5)**  
    Lists common mobile app theme component file import errors and how to resolve them.