---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bc463298ec5d1c1fc84a9d87f96237433b14c2dcaabadfe45df15a23eeaaa07d
title: Configure the Sample Forecast Set for Account Hierarchy
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/mfg_account_hierarchy_forecasting_package_forecast_set.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.mfg_account_hierarchy_forecasting_package_forecast_set.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ce096472d239fb278aa7afe13554420709733730932f91e6e42510b18acc50fa
description: After you install the Account Hierarchy DPEs and Forecast Set package in your Salesforce org, edit the sample forecast set that’s included as a component in the package. You must clone the Data Processing Engine (DPE) templates that are also part of the package to create and activate DPE definitions. You can then select these definitions in the sample forecast set, and make other changes as required. For example, you can add custom measures, add forecast dimensions, define additional forecast adjustment periods, and more.
products:
  - Manufacturing
release: "264"
---
# Configure the Sample Forecast Set for Account Hierarchy

After you install the Account Hierarchy DPEs and Forecast Set package in your Salesforce org, edit the sample forecast set that’s included as a component in the package. You must clone the Data Processing Engine (DPE) templates that are also part of the package to create and activate DPE definitions. You can then select these definitions in the sample forecast set, and make other changes as required. For example, you can add custom measures, add forecast dimensions, define additional forecast adjustment periods, and more.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d28442e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d28442e63 ">To modify forecast settings: </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d28442e63 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

1. 1\. From Setup, enter Manufacturing in the Quick Find box, and then select **Advanced Account Forecasting**.
2. Click **Edit** for Sample Forecast Set for Account Hierarchy.
3. Expand the **Building Blocks** section.
4. Click **Edit** for Data Processing Engine Definitions.
5. Select the cloned and activated DPE definitions in the Generation Definition, Recalculation Definition, and Rollover Definition fields.
6. Make other changes as required.
7. Click **Save**.
8. Click **Activate**.