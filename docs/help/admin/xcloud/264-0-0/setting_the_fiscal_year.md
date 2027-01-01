---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 81746a4e1149a26055bb64fb05aa39fcda74543a836a45b5a3feeec533692d39
title: Set the Fiscal Year
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/setting_the_fiscal_year.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.setting_the_fiscal_year.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2af2071638bb178c57778dbaf7b0bb58175fca4bf43fb7759a4f2ac6faf5276e
description: If your company follows the Gregorian calendar year but you want to change the fiscal year start month, use standard fiscal years. If your company does not observe a standard fiscal year, you can enable custom fiscal years, which define a more complex fiscal year structure.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Set the Fiscal Year

If your company follows the Gregorian calendar year but you want to change the fiscal year start month, use standard fiscal years. If your company does not observe a standard fiscal year, you can enable custom fiscal years, which define a more complex fiscal year structure.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>All</strong> Editions except for <strong>Database.com</strong>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d159599e67">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d159599e67 ">To change fiscal year:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d159599e67 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

![Warning](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_warning.png)

Warning If you change your fiscal year start month, quota and adjustment information is purged.

For specific information on both types of fiscal years, see [Define Your Fiscal Year](https://help.salesforce.com/s/articleView?id=xcloud.admin_about_cfy.htm&release=264.0.0&type=5 "Specify a fiscal year that fits your business needs.").

1. Back up your current data and export it into a set of comma-separated values (CSV) files. Run a data backup export because changing the fiscal year causes fiscal periods to shift. This change affects opportunities and forecasts organization-wide.
2. From Setup, enter Fiscal Year in the Quick Find box, then select **Fiscal Year**.
3. Select Standard Fiscal Year or Custom Fiscal Year.
    - To create a standard fiscal year, choose the start month. Then specify whether the fiscal year name is based on the year in which it begins or ends.
    - To create a custom fiscal year, click **Enable Custom Fiscal Years**, click **OK**, and define your fiscal year.
        
        Custom fiscal years cannot be disabled once enabled. Enabling custom fiscal years has impacts on your reports, forecasts, quotas, and other date-sensitive material. Do not enable custom fiscal years unless you understand and are prepared for all the implications.
4. Click **Save**.