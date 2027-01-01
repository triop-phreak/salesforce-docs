---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 69a77dc846f6360345e2d3e73f367175c0c7f0dd3402e68175c4a4d595a0791c
title: Filter Advanced Account Forecasts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/aaf_user_filter_parent.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.aaf_user_filter_parent.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 41280131e22d46127f27b12bc8fbb02824ceb6e904fa4d608f89461476444b7a
description: Declutter your advanced account forecast data to focus on the key forecasts. Filter your forecast data by dimensions and time periods by using standard filters. You can also filter your data by the list views on the Advanced Account Forecast Fact object by using advanced filters.
products:
  - Manufacturing
release: "264"
---
# Filter Advanced Account Forecasts

Declutter your advanced account forecast data to focus on the key forecasts. Filter your forecast data by dimensions and time periods by using standard filters. You can also filter your data by the list views on the Advanced Account Forecast Fact object by using advanced filters.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d40444e72">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d40444e72 ">To modify advanced account forecasts</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d40444e72 ">Read and Edit permissions on Advanced Account Forecast</td>

          </tr>
        </tbody>
      </table>

## Filter Advanced Account Forecasts by Dimensions and Periods

Use standard filters to view advanced account forecast data by time periods and dimensions.

1. From the App Launcher, find and select **Advanced Account Forecast Set Uses**.
2. Open the record that you want to create the standard filters for.
3. On the Advanced Forecast tab, click ![filter icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-manufacturing-264-0-0-production-enus/ad85a6ab-9a3d-4896-a5a7-95e41aa58ef2/manufacturing/images/224_mfg_filter_icon.png).
4. Select **Standard**.
5. Specify the values for the dimensions.
    
    For example, Product.
6. If necessary, select a time period.
    
    | Time Period | Description |
    | --- | --- |
    | Current Periods | Shows the forecasts for the current and seven subsequent months. |
    | Range | Shows the forecasts for a date range. |
    | Set Periods | Shows the forecasts for selected periods. |
    
    Keep in mind that when you specify a dimension and a time period, you see only the data that meets both the criteria.
7. Click **Apply**.

After you apply the filter, you can view the advanced account forecast data filtered by the specified criteria.

## Filter Advanced Account Forecasts by Forecast Fact List Views

Use advanced filters to view advanced account forecast data filtered by the list views that you create on the Advanced Account Forecast Fact object. You can create list views that filter Advanced Account Forecast Fact records based on sophisticated filter criteria. Then, on the advanced account forecast set use record, you can use the advanced filter to filter the forecast data by the Advanced Account Forecast Fact list view.

To use advanced filters, first create a list view on the Advanced Account Forecast Fact object. Define your list view filter criteria by specifying the desired fields on the Advanced Account Forecast Fact object, operators, and logic statements. See [Create or Clone a List View in Lightning Experience](https://help.salesforce.com/s/articleView?id=xcloud.customviews_lex.htm&type=5&language=en_US). You can't use the list views of a custom forecast fact object to filter advanced account forecasts.

1. From the App Launcher, find and select **Advanced Account Forecast Set Uses**.
2. Open the record that you want to create the advanced filters for.
3. On the Advanced Forecast tab, click ![filter icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-manufacturing-264-0-0-production-enus/ad85a6ab-9a3d-4896-a5a7-95e41aa58ef2/manufacturing/images/224_mfg_filter_icon.png).
4. Select **Advanced**.
5. Search and select an advanced account forecast fact list view.
6. Click **Apply**.

After you apply the filter, you can view the advanced account forecast data filtered by the selected list view.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-manufacturing-264-0-0-production-enus/ad85a6ab-9a3d-4896-a5a7-95e41aa58ef2/images/icon_example.png)

Example

A manufacturing company sells products in two locations: New York and Singapore. They sell products under two product categories: Hammers and Compactors. Here’s how they set up advanced account forecasting.

- Dimensions: Location and Product Category
- Measures: Order Revenue, Order Quantity, and Adjusted Order Revenue
- Period frequency: Monthly
- Start date: January 1, 2022
- End date: December 31, 2022

The forecast for their partner account, Acme, has twelve monthly periods starting from January 1, 2022 and ending on December 31, 2022. The forecast has 48 forecast fact records (12 periods \* 2 locations \* 2 product categories).

The account manager for the manufacturing company wants to view the forecasts for only the Compactor products in Singapore. To see this data, the account manager create a list view called _Compactors Singapore 2022_ on the Advanced Account Forecast Fact object with these filters.

- Location equals Singapore
- Product Category equals Compactor

To view the forecast data for the Compactor products in Singapore, the account manager opens the Advanced Account Forecast Set Partner record for Acme and selects the **Compactors Singapore 2022** list view for the advanced filter.