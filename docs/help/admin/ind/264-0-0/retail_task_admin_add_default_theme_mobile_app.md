---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 819069e3e2a9ed0edd497b7361195b2e29d48ad6f168a928f3bb307053455bcf
title: Configure Default Mobile Theme
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/retail_task_admin_add_default_theme_mobile_app.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.retail_task_admin_add_default_theme_mobile_app.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5648a044b1a0c667000a02925297106a392a1b74829e5b11c6171afb142a114b
description: Apply the standard UI theme to your Consumer Goods offline mobile app.
products:
  - Consumer Goods
release: "264"
---
# Configure Default Mobile Theme

Apply the standard UI theme to your Consumer Goods offline mobile app.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience </p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and
                <strong>Unlimited</strong> Editions that have Consumer Goods Cloud enabled
              </p>
            </td>

          </tr>
        </tbody>
      </table>

Consumer Goods Cloud offers two mobile themes out of the box: Salesforce Theme and Salesforce High Contrast Theme, also called as the core themes. In the Sync Management app, the admin can set one of these core themes as default. You cannot directly customize Salesforce themes. You can choose to either clone the core theme and tailor it, or create and apply your own custom themes. When multiple themes are active, sales reps can easily switch to their preferred theme on the offline mobile app.

To add a core theme or to apply the latest updates to a core theme after upgrading your Consumer Goods Cloud, do this.

1. From Setup, in the Quick Find box, enter Static Resources, and then select **Static Resources**.
2. Download the **Theme** file.
    
    This file's description is “This folder consists of mobile theme data”.
3. Click **View file**.
4. Extract the contents of the ZIP.
5. [Import](https://help.salesforce.com/s/articleView?id=se_task_import_mob_app_theme.htm&type=5&language=en_US) the Salesforce\_Theme.csv file.
6. [Attach](https://help.salesforce.com/s/articleView?id=se_task_import_mob_app_theme.htm&type=5&language=en_US) the Salesforce\_Theme\_Icons.zip file to the imported theme.
    
    When Salesforce updates the core themes, the changes aren't automatically applied to the custom or customized themes of a project. To apply the core theme updates, implement the changes manually. To know about updates to any core themes, see the Consumer Goods Cloud release notes. Check the list of the [common errors while importing mobile app themes](https://help.salesforce.com/s/articleView?id=ind.se_concept_common_errors_mob_app_themes.htm&type=5&language=en_US) and the possible reasons or resolutions.