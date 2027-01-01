---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 703587127b5ff7709ee511f024502dcc8db3f30b6478ee5ca0b012eae1b464d3
title: Import Mobile App Themes
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/se_task_import_mob_app_theme.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.se_task_import_mob_app_theme.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bee508f75b15279e2c0161fa5222deee77dcff2be919455d0851baf8756c5531
description: Import an exported mobile app theme CSV file into a target Salesforce org, optionally overwriting an existing theme.
products:
  - Consumer Goods
release: "264"
---
# Import Mobile App Themes

Import an exported mobile app theme CSV file into a target Salesforce org, optionally overwriting an existing theme.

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
      </table>

After importing a core theme to your current or upgraded Consumer Goods Cloud app, you can edit the theme and attach the mobile app theming zip file. If the existing theme is a core theme, the import succeeds only if the imported file is also a core theme. The import process replaces the existing core theme in the app and becomes the new core theme. Importing a theme doesn't affect your custom, or cloned or customized themes.

1. From the App Launcher of your target Salesforce org, find and select **Sync Management**.
2. Click **Mobile App Themes**.
3. Click **Import Theme**.
4. Click **Choose File** and select the CSV file of the mobile app theme that you want to import.
5. If the theme detail exists in the associated Salesforce org and you want to overwrite it with the contents of the CSV file, click **Overwrite existing theme**.
6. Click **Import**.
    
    If you overwrite the existing theme, the label languages in the existing theme that aren’t in the imported theme are retained. The label languages in the existing theme that are also in the import file are overwritten. New label languages are added in the import file.

- **[Common Errors While Importing Mobile App Themes](https://help.salesforce.com/s/articleView?id=ind.se_concept_common_errors_mob_app_themes.htm&release=264.0.0&type=5)**  
    Review common errors, causes, and resolutions when importing a mobile app theme fails.