---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: befee41f2e4541eeb92213463902ad52207da0f90ee346074bf13f953f6d2403
title: Configure a Forecast Set for Program Based Business
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/pbb_create_building_blocks_task.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.pbb_create_building_blocks_task.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7315a329e04a5e51e0a8b3bdebac422a83735696e0756cd09857834d645ac32c
description: Define forecast fact object field mappings, forecast frequencies, and data processing engine definitions for the forecast set. Also define adjustment periods to provide different stakeholders an option to modify forecast data based on their insights into market conditions, growth in either a specific product or industry segment, and any other trends.
products:
  - Manufacturing
release: "264"
---
# Configure a Forecast Set for Program Based Business

Define forecast fact object field mappings, forecast frequencies, and data processing engine definitions for the forecast set. Also define adjustment periods to provide different stakeholders an option to modify forecast data based on their insights into market conditions, growth in either a specific product or industry segment, and any other trends.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d11069e69">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d11069e69 ">To create forecast sets:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d11069e69 ">Manufacturing Advanced Account Forecast permission set</td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Manufacturing, and then select **Advanced Account Forecasting**.
2. Navigate to the Forecast Sets tab.
3. Click **Edit** next to your forecast set name.
4. Expand the Building Blocks section.
5. Enter forecast period and fact object details.
    
     
    | Field | Value |
    | --- | --- |
    | Period Group | Period group of the forecast set. For example, if you create a forecast set for program forecasts, select the period group that you created for program forecasts. |
    | Forecast Fact Object | Forecast fact object of forecasts. For example, if want to create a forecast set for program forecasts, select Manufacturing Program Forecast Fact. |
    
    ![Forecast period and fact object](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-manufacturing-264-0-0-production-enus/ad85a6ab-9a3d-4896-a5a7-95e41aa58ef2/manufacturing/images/238_pbb_forecast_period_fact_object.png)
6. Enter forecast fact field mapping details.
    
     
    | Field | Value |
    | --- | --- |
    | Account | Name of the manufacturing program lookup field in the fact record. |
    | Period | Name of the period lookup field in the fact record. |
    | Forecast Quantity | Name of the forecast quantity field in the fact record. |
    | Forecast Revenue | Name of the forecast revenue field in the fact record. |
    | Forecast Status | Name of the status field in the fact record. |
    | Forecast Set | Name of the account forecast set use lookup field in the fact record. |
    
    ![Forecast fact field mappings](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-manufacturing-264-0-0-production-enus/ad85a6ab-9a3d-4896-a5a7-95e41aa58ef2/manufacturing/images/238_forecast_fact_field_mapping.png)
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-manufacturing-264-0-0-production-enus/ad85a6ab-9a3d-4896-a5a7-95e41aa58ef2/images/icon_note.png)
    
    Note Before activating the forecast set, ensure that you specify the forecast fact field mappings.
7. Enter forecast frequency details.
    
     
    | Field | Value |
    | --- | --- |
    | Calculation Frequency | Frequency at which forecasts are calculated for the forecast set. Select either Monthly, Quarterly, or Yearly. |
    | Rollover Frequency | Frequency at which forecasts for new periods are generated. |
8. f you're creating a forecast set for component forecasts, select the Data Processing Engine definitions for generation, regeneration, rollover, and recalculation.
    
    ![Define data processing engine definitions](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-manufacturing-264-0-0-production-enus/ad85a6ab-9a3d-4896-a5a7-95e41aa58ef2/manufacturing/images/238_pbb_dpe_definitions.png)
9. Expand the Forecast Dimensions section and enter details.
    
     
    | Field | Description |
    | --- | --- |
    | Name | Name of the dimension. |
    | Forecast Fact Dimension Field | Name of the forecast fact dimension field in the associated forecast fact object. |
    | Display Order | Position (from left to right) of this dimension as a column in the forecast table. Measure values are grouped by the first dimension, then by the next dimension, and so on. For example, when you enter 1 for the product dimension and 2 for the location dimension, measure values are grouped by product and then by location. |
10. Enter the required details for these fields.
    
     
    | Field | Description |
    | --- | --- |
    | Name | Name of the dimension. |
    | Forecast Fact Dimension Field | Name of the forecast fact dimension field in the associated forecast fact object. For more information on the dimensions associated with the out-of-the-box forecast fact objects, see [Forecast Fact Objects with Program Based Business](https://help.salesforce.com/s/articleView?id=ind.pbb_forecast_fact_objects.htm&release=264.0.0&type=5 "These predefined forecast fact objects are available with Program Based Business."). |
    | Display Order | Position (from left to right) of this dimension as a column in the forecast table. Measure values are grouped by dimensions. For example, when you enter 1 for the product dimension and 2 for the location dimension, measure values are grouped by product and then by location. |
    
    ![Create forecast set dimension](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-manufacturing-264-0-0-production-enus/ad85a6ab-9a3d-4896-a5a7-95e41aa58ef2/manufacturing/images/238_pbb_forecast_set_dimension.png)
11. Expand the Forecast Measures section and enter details.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d11069e502">Field</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d11069e505">Description</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d11069e502 ">Name</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d11069e505 ">Name of the measure. For example, Forecasted Revenue.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d11069e502 ">Forecast Fact Measure Field </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d11069e505 ">Name of the forecast fact measure field in the associated forecast fact object. For
                  more information on the measures associated with the out-of-the-box forecast fact objects,
                  see <a href="https://help.salesforce.com/s/articleView?id=ind.pbb_forecast_fact_objects.htm&amp;release=264.0.0&amp;type=5" title="These predefined forecast fact objects are available with Program Based Business.">Forecast Fact Objects with Program Based
                    Business</a>.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d11069e502 ">Measure Type</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d11069e505 ">Type of measure. For example, Quantity.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d11069e502 ">Aggregation Type</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d11069e505 ">Aggregation type to use for the measure. For example, Sum, Avg, and so on.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d11069e502 ">Calculation Method</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d11069e505 ">
                  <p>Method to calculate the measure. Select from these values.</p>
                  <ul>
                    <li>Batch Process: A batch process, such as Data Processing Engine definitions, to
                      calculate measure values.</li>
                    <li>User-Editable: Users can edit forecast values.</li>
                    <li>Forecast Formula: Forecast values are calculated using the forecast formula.</li>
                  </ul>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d11069e502 ">Track Adjustments </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d11069e505 ">This option is not available for Program Based Business forecast sets.</td>

              </tr>
            </tbody>
          </table>
12. Specify the required details for these fields.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d11069e606">Field</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d11069e609">Description</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d11069e606 ">Name</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d11069e609 ">Name of the measure. For example, Forecasted Revenue.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d11069e606 ">Forecast Fact Measure Field </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d11069e609 ">Name of the forecast fact measure field in the associated forecast fact object.
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d11069e606 ">Measure Type</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d11069e609 ">Type of measure. For example, Quantity.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d11069e606 ">Aggregation Type</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d11069e609 ">Aggregation type to use for the measure. For example, Sum, Avg, and so on.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d11069e606 ">Calculation Method</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d11069e609 ">
                  <p>Method for calculating the measure. Options include:</p>
                  <ul>
                    <li>Batch Process: A batch process, such as Data Processing Engine definitions, to
                      calculate measure values.</li>
                    <li>User-Editable: Users can edit forecast values.</li>
                    <li>Forecast Formula: Forecast values are calculated using the forecast formula.</li>
                  </ul>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d11069e606 ">Track Adjustments </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d11069e609 ">Indicates whether the adjustments made to the advanced account forecast values for
                  this measure are tracked. This option is not available for Program Based Business forecast
                  sets.</td>

              </tr>
            </tbody>
          </table>
13. Expand the Forecast Adjustment Periods section and enter details.
    
     
    | Field | Description |
    | --- | --- |
    | User Profile | Profile of the user who makes the adjustment. |
    | Frequency | Frequency at which you can make adjustments. |
    | Period Start Day | Number of days from the beginning of the specified frequency during which you can adjust forecast values. For example, to start the adjustment period from the fifth day of the month or quarter, enter 5. |
    | Duration Days | Number of days for which the adjustment period remains open. For example, to specify an adjustment duration of 10 days beginning on the provided period start day, enter 10. |
    
    ![Define forecast adjustments](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-manufacturing-264-0-0-production-enus/ad85a6ab-9a3d-4896-a5a7-95e41aa58ef2/manufacturing/images/238_pbb_forecast_set_adjustment.png)