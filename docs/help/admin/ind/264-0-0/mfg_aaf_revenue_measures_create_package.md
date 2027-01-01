---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b1717cf7e04a7f61dd913eca9e071c794a613838601efb14ad82506e607fb7ea
title: Create and Upload Packages for Advanced Account Forecast Revenue Measures
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/mfg_aaf_revenue_measures_create_package.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.mfg_aaf_revenue_measures_create_package.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f912ecdd329e52c4107cbec6b78ce756502fe13e3248810efeb7aea3c6004037
description: Create and upload packages in your Learning trial org with the required assets for Advanced Account Forecast Revenue Measures.
products:
  - Manufacturing
release: "264"
---
# Create and Upload Packages for Advanced Account Forecast Revenue Measures

Create and upload packages in your Learning trial org with the required assets for Advanced Account Forecast Revenue Measures.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d20143e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d20143e66 ">To create the package:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d20143e66 ">Create AppExchange Packages</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d20143e66 ">To upload the package:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d20143e66 ">Upload AppExchange Packages</td>

          </tr>
        </tbody>
      </table>

1. Log in to your [Learning trial org](https://help.salesforce.com/s/articleView?id=ind.mfg_learn_trial_orgs.htm&release=264.0.0&type=5 "Get hands-on experience with Manufacturing Cloud and Rebate Management in a full-featured trial experience. Trial orgs are intended for proof of concept and guided self-exploration. Trial orgs expire in 30 days.").
2. From Setup, in the Quick Find box, enterPackage Manager, and then select **Package Manager**.
3. Click **New**.
4. Enter these details.
    
    - Package Name: Revenue Measures Custom Fields and Permissions
    - Description: Custom fields and permissions for Advanced Account Forecasting Revenue Measures.
5. Click **Save**.
6. Click **Add** to define components.
7. Select **Custom Field** in Component Type and select these fields on the Advanced Account Forecast Fact object.
    
    - Actual Gross Margin Percent
    - Actual Profit
    - Cost Per Unit
    - Fixed Cost
    - Forecasted Gross Margin Percent
    - Total Cost
8. Click **Add to Package**.
9. Select **Permission Set** in Component Type and select the Manufacturing AAF Revenue Measures permission set.
10. Click **Add to Package**.
    
    ![Package 1 for Revenue Measures](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-manufacturing-264-0-0-production-enus/ad85a6ab-9a3d-4896-a5a7-95e41aa58ef2/manufacturing/images/aaf_revenue_measures_pkg1.png)
11. Click **Upload**.
12. Enter these details and click **Upload**.
    
    - Version Name: Revenue Measures Fields
    - Version Number: 1.0
    
    An installation package URL is generated.
    
    ![Upload Package 1 for Revenue Measures](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-manufacturing-264-0-0-production-enus/ad85a6ab-9a3d-4896-a5a7-95e41aa58ef2/manufacturing/images/aaf_rm_upload_package1.png)
13. Make a note of the installation package URL. This URL is used to install the custom fields into your org.
14. In Package Manager, click **New** to create another package with these details.
    
    - Package Name: Revenue Measures DPEs and Flow
    - Description: Custom Data Processing Engine templates and flows for Advanced Account Forecasting Revenue Measures.
15. Add these components in the Revenue Measures DPEs and Flow package.
    
      
    | Component Type | Component API Name | Description |
    | --- | --- | --- |
    | Batch Calculation Job Definition | GenerateAccountForecastWithRevenueMeasures | DPE definition to generate a forecast with revenue measures. |
    | Batch Calculation Job Definition | RecalculateAccountForecastWithRevenueMeasures | DPE definition to recalculate a forecast with revenue measures. |
    | Batch Calculation Job Definition | RegenerateAccountForecastWithRevenueMeasures | DPE definition to regenerate a forecast with revenue measures. |
    | Batch Calculation Job Definition | RolloverAccountForecastWithRevenueMeasures | DPE definition to rollover a forecast with revenue measures. |
    | Flow Definition | CreateForecastSetforRevenueMeasures | A flow to create the forecast set record. |
    
    ![Package 2 for Revenue Measures](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-manufacturing-264-0-0-production-enus/ad85a6ab-9a3d-4896-a5a7-95e41aa58ef2/manufacturing/images/aaf_revenue_measures_pkg2.png)
16. Enter these details and upload the package.
    
    - Version Name: Revenue Measures DPEs
    - Version Number: 1.0
17. Make a note of the installation package URL. This URL is used to install the additional assets for Advanced Account Forecast Revenue Measures into your org.
    
    ![Upload Package 2 for Revenue Measures](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-manufacturing-264-0-0-production-enus/ad85a6ab-9a3d-4896-a5a7-95e41aa58ef2/manufacturing/images/aaf_rm_upload_package.png)