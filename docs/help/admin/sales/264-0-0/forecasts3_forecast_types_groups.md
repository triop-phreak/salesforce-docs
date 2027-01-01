---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b3f9d5cd8dfc435351d5b155a8e64d5514bb28170ebaceaeec75f25f4e9caf4a
title: Group Pipeline Forecasts to Match Your Business
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/forecasts3_forecast_types_groups.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.forecasts3_forecast_types_groups.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6db7c60efbcf9921e06f8baa82c5f4c554eb7b01b821506704b4de146b545d76
description: Group forecasts into segments that make sense for your business. For example, define forecast groups that represent the industries your products and services serve or your company’s business units. You can also group forecasts by product family.
products:
  - Sales Cloud
release: "264"
---
# Group Pipeline Forecasts to Match Your Business

Group forecasts into segments that make sense for your business. For example, define forecast groups that represent the industries your products and services serve or your company’s business units. You can also group forecasts by product family.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Performance</strong>, and <strong>Developer</strong> Editions and in <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Sales</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
          <colgroup>
            <col style="width:50%">
            <col style="width:50%">
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d10370e77">User Permissions Needed</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d10370e77 ">To define picklists and edit product families:</td>

              <td class="slds-cell-wrap" style="vertical-align:top;" headers="d10370e77 ">Customize Application</td>

            </tr>
            <tr class="">
              <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d10370e77 ">To create and manage a forecast type:</td>

              <td class="slds-cell-wrap" style="vertical-align:top;" headers="d10370e77 ">
                <p>Customize Application </p>
                <p>AND </p>
                <p style="margin-bottom:0;">View Setup and Configuration</p>
              </td>

            </tr>
          </tbody>
        </table>

## Group Pipeline Forecasts by Custom Picklist

If your business model includes groups that sales managers use to forecast sales, use custom single-selection picklists to define a forecast group. Then, define forecast types that group forecast rollup totals by the picklist’s values. Grouping forecasts using a custom picklist is available for forecast types created in Spring ’24 or later that are based on the Opportunity and Opportunity Product objects.

1. From Object Manager, add a custom single-selection picklist to the Opportunity, Opportunity Product, or Product object. You can also use a preexisting custom single-selection picklist. Make sure the picklist is available on the page layouts that your sales reps and forecast managers use.
2. From Setup, in the Quick Find box, enter Forecasts Settings, and then select **Forecasts Settings.**
3. In the Available Forecast Types section, create a forecast type based on the Opportunity or Opportunity Product object. If you added the picklist to the Product object, create the forecast using the Opportunity object.
4. As you complete the forecast type setup flow, select the picklist to group by and select the values from the picklist to show in the forecast type.
    
    You can select up to 50 values from the identified custom picklist to include in the forecast.
5. To see the group selection for each opportunity, add the picklist field as a column in the opportunity list for the forecast type.
6. Save your changes, and then activate the forecast type.

## Group Pipeline Forecasts by Product Family

If your company groups its products and services into product families such as Hardware and Software, you can group forecasts using families instead of a custom picklist. Grouping forecasts by product family is available for forecasts based on the Opportunity Product, Line Item Schedule, and Opportunity Product Split objects.

The product families you select to use in forecasts apply to all forecast types that are grouped using product families. If you require separate groups for each forecast type, use custom picklists instead.

1. In Object Manager, define your company’s product families in the Product Family field on the Product object.
2. From Setup, in the Quick Find box, enter Forecasts Settings, and then select **Forecasts Settings**.
3. Ensure that at least one forecast type that groups by product family is active.
4. In Forecasts Settings, in the Manage Product Family Groupings section, select the product families that you want to include in forecasts.
5. Save your changes.

#### See Also

- [Organize Products with Product Families](https://help.salesforce.com/s/articleView?id=sales.customize_productfamily.htm&type=5&language=en_US)
- [Create a Custom Picklist Field](https://help.salesforce.com/s/articleView?id=platform.fields_creating_picklists.htm&type=5&language=en_US)
- [Configure and Activate Pipeline Forecast Types](https://help.salesforce.com/s/articleView?id=sales.forecasts3_enabling_data_sources.htm&release=264.0.0&type=5 "Let your sales team choose between forecast types to project sales from multiple perspectives.")