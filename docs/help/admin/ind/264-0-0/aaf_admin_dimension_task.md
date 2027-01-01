---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c99fd3532bd5e3394f571f6151abbe3e6441f62c62be8980ce144d514e914576
title: Define a Dimension Source for Advanced Account Forecasting
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/aaf_admin_dimension_task.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.aaf_admin_dimension_task.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b787c493cdaa5cf2b27827391949118595fe3aba502eb197772bf0d82fc4f186
description: Dimensions are qualitative attributes, such as product, region, customer segment, business unit, and inventory location, that group forecast data. In Advanced Account Forecasting, dimensions segment the forecasts that appear in the forecasts table. When you configure a forecast set, you can select the dimensions to be used in forecast set. To choose dimensions for a forecast set, first, you must define the source objects for the dimensions. For example, you can define Category as the source object for the product category dimension.
products:
  - Manufacturing
release: "264"
---
# Define a Dimension Source for Advanced Account Forecasting

Dimensions are qualitative attributes, such as product, region, customer segment, business unit, and inventory location, that group forecast data. In Advanced Account Forecasting, dimensions segment the forecasts that appear in the forecasts table. When you configure a forecast set, you can select the dimensions to be used in forecast set. To choose dimensions for a forecast set, first, you must define the source objects for the dimensions. For example, you can define Category as the source object for the product category dimension.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d89256e72">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d89256e72 ">To modify forecast settings:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d89256e72 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

Ensure that your forecast fact object contains a field corresponding to the dimension you create. See [Manage Your Forecast Fact Object for Advanced Account Forecasting](https://help.salesforce.com/s/articleView?id=ind.aaf_admin_custom_fact_task.htm&release=264.0.0&type=5 "A forecast fact object stores generated forecast values, such as forecast revenue and quantity. Each forecast fact record represents a set of forecast values for a combination of dimensions and a forecast set. The fields in a forecast fact object represent dimensions, such as account and product, and measures, such as opportunity quantity and forecasted revenue. The records in a forecast fact object are updated based on forecast set configurations whenever the forecast data calculations happen. Advanced Account Forecasting includes a predefined forecast fact object called Advanced Account Forecast Fact. To meet your business needs, you can add fields to the Advanced Account Forecast Fact object or create a custom forecast fact object.").

1. From Setup, in the Quick Find box, enter Advanced Account Forecasting, and then select **Advanced Account Forecasting**.
2. Go to the Dimensions tab.
3. Click **New**.
4. Specify a name and a source object for the dimension.
    
    For example, create a dimension called Business Region with the source object as Location.
5. Save your work.
    
    ![create new dimension](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-manufacturing-264-0-0-production-enus/ad85a6ab-9a3d-4896-a5a7-95e41aa58ef2/manufacturing/images/mfg_new_dimension.png)

You can use the dimension you created in a forecast set.