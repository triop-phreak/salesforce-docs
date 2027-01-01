---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6a61616ab1463aeea196a58d2a10a4ffd751fc9fa9297c199250d530b1f13283
title: Export Mobile App Themes
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/se_task_export_mob_app_theme.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.se_task_export_mob_app_theme.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: de17c9b6e19c4491e9b2805ba4d72995b761e09b4e03635c70291af4cb68db5a
description: Export a mobile app theme as a .csv file so that you can transfer it to another Salesforce org.
products:
  - Consumer Goods
release: "264"
---
# Export Mobile App Themes

Export a mobile app theme as a .csv file so that you can transfer it to another Salesforce org.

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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d6313e68">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d6313e68 ">To export mobile app themes:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d6313e68 ">CGCloud Business Admin</td>

          </tr>
        </tbody>
      </table>

To transfer a mobile app theme from one Salesforce org to another, export a mobile app theme from your Salesforce org as a .csv file, and then import the theme into another Salesforce org.

You can change the UI color of the theme that you’re importing in the csv theme file. The mobile theming zip file that contains theme images and icons isn’t included in the exported file, and you must manually add the file to a mobile theme after imporing it.

1. From the App Launcher, find and select **Sync Management**.
2. Click **Mobile App Themes**.
3. Click the mobile app theme that you want to export.
4. Click **Export Theme**.
    
    The mobile app theme is stored as a .csv file in your local system.