---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 96725249ec4a1fe7b1518510d14892be0c11405a0d27a2ea009842a13df82000
title: Create the Forecast Set for Advanced Account Forecast Revenue Measures
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/mfg_aaf_revenue_measures_create_forecast_set.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.mfg_aaf_revenue_measures_create_forecast_set.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: abf4bb1e66229e44bc9bb6ec8f2d2733a81b57fc8a14d7bd6d8dd8afd12f5026
description: Create the provided Advanced Account Forecast Revenue Measure forecast set using a predefined flow.
products:
  - Manufacturing
release: "264"
---
# Create the Forecast Set for Advanced Account Forecast Revenue Measures

Create the provided Advanced Account Forecast Revenue Measure forecast set using a predefined flow.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d28034e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d28034e66 ">To create a forecast set:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d28034e66 ">Manufacturing Advanced Account Forecasting</td>

          </tr>
        </tbody>
      </table>

To view key revenue measures in your forecasts, you need a forecast set configured to show this data. To help you get started, one of the packages that you installed from the Learning trial org includes a preconfigured revenue measures forecast set. When you installed the package, this forecast set was made available in your org. All you need to do is add it to your org.

![Warning](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-manufacturing-264-0-0-production-enus/ad85a6ab-9a3d-4896-a5a7-95e41aa58ef2/images/icon_warning.png)

Warning You can install this metadata only once in your org.

1. From Setup, in the Quick Find box, enter Flows, and then select **Flows**.
2. Click to open the **Create Forecast Set for Revenue Measures** flow.
    
    ![Create a forecast set for revenue metrics](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-manufacturing-264-0-0-production-enus/ad85a6ab-9a3d-4896-a5a7-95e41aa58ef2/manufacturing/images/mfg_aaf_rm_create_forecast_set.png)
3. Click **Run**.

#### See Also

- [Create and Configure Forecast Sets for Advanced Account Forecasting](https://help.salesforce.com/s/articleView?id=ind.aaf_admin_forecast_set_task.htm&release=264.0.0&type=5 "A forecast set represents a set of configurations for forecasts for a particular business objective. These configurations include forecast dimensions, measures, adjustment periods, calculation methods, and calculation frequencies. Forecast sets can vary based on business units, locations, product lines, or other factors. For example, a company can have two forecast sets: one on the sales demand forecasts for the Hammer product in Japan ship-to location and another for service revenue forecasts for the Forklift product family in the France location.")