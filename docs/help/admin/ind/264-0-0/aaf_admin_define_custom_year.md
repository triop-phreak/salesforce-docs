---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c430b67295ec61cdf6e1a99b043118fd3f0445a7b72d711fa20f16e873009bed
title: Define Custom Fiscal Years for Advanced Account Forecasting
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/aaf_admin_define_custom_year.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.aaf_admin_define_custom_year.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e7ca6ef286fc0fb64eabcb626b7dc086a08c61c2835d18adab3d4de4bb8d84b4
description: If your fiscal year follows a different structure from the Gregorian calendar, you can define a custom fiscal year. You can calculate, roll over, and show forecasts based on custom fiscal years. You must define a custom fiscal year if you want to use the weekly forecast frequency.
products:
  - Manufacturing
release: "264"
---
# Define Custom Fiscal Years for Advanced Account Forecasting

If your fiscal year follows a different structure from the Gregorian calendar, you can define a custom fiscal year. You can calculate, roll over, and show forecasts based on custom fiscal years. You must define a custom fiscal year if you want to use the weekly forecast frequency.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d98536e72">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d98536e72 ">To change fiscal year</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d98536e72 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

![Warning](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-manufacturing-264-0-0-production-enus/ad85a6ab-9a3d-4896-a5a7-95e41aa58ef2/images/icon_warning.png)

Warning After you enable custom fiscal years, you can’t disable the feature. However, to revert to standard fiscal years, you can define custom fiscal years that follow the same Gregorian calendar structure as the Salesforce standard fiscal years.

![Warning](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-manufacturing-264-0-0-production-enus/ad85a6ab-9a3d-4896-a5a7-95e41aa58ef2/images/icon_warning.png)

Warning If you have an existing implementation of Account Forecasting or Advanced Account Forecasting, after you enable custom fiscal years, sometimes all your forecasts data gets corrupted. To fix this issue, run the Recalculate All option for Account Forecasting or the Regenerate Account Forecast data processing engine definition for Advanced Account Forecasting.

1. From Setup, in the Quick Find box, enter Fiscal Year, and then select **Fiscal Year**.
2. To create a custom fiscal year, select **Custom Fiscal Years**. ![enable custom fiscal year](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-manufacturing-264-0-0-production-enus/ad85a6ab-9a3d-4896-a5a7-95e41aa58ef2/manufacturing/images/mfg_custom_fiscal_year.png)
3. Select **Yes** to acknowledge the implications.
4. Click **Enable Custom Fiscal Years**, and define your fiscal year.
    
    See [Define a Custom Fiscal Year](https://help.salesforce.com/s/articleView?id=xcloud.admin_define_cfy.htm&type=5&language=en_US).
5. Save your work.