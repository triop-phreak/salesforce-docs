---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 21ee0e6ab824bdd4227ac8b38feaf4b199fd4b68b40c280598d0a328e62d897d
title: Create a Forecast Set for Advanced Account Forecasts with Opportunity Line Item Schedules Prebuilt App
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/mfg_opptylineitemschedules_forecastset.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.mfg_opptylineitemschedules_forecastset.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 05ee0174a14f23cf6439a3a58826affe4503de1a131f387a228f8130b079cc0c
description: To generate forecasts based on opportunity line item schedules, specify the necessary forecasting configurations in a forecast set. You must specify the data processing engine definitions that come with the Advanced Account Forecasts with Opportunity Line Item Schedules prebuilt app, create forecast dimensions and measures, and more.
products:
  - Manufacturing
release: "264"
---
# Create a Forecast Set for Advanced Account Forecasts with Opportunity Line Item Schedules Prebuilt App

To generate forecasts based on opportunity line item schedules, specify the necessary forecasting configurations in a forecast set. You must specify the data processing engine definitions that come with the Advanced Account Forecasts with Opportunity Line Item Schedules prebuilt app, create forecast dimensions and measures, and more.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d70702e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d70702e63 ">To configure a forecast set:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d70702e63 ">Manufacturing Advanced Account Forecast Permission Set</td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Advanced Account Forecasting, and then select **Advanced Account Forecasting**.
2. Click **New**.
3. Specify the details of the forecast set and select **Advanced Account Forecast Fact** as the forecast fact object.
4. Save your changes.
5. Expand the Building Blocks section.
6. Specify forecast fact field mappings.
    
    1. In the Forecast Fact Field Mappings section, click **Edit**.
    2. Specify these details and save your changes.
    
    - Forecast Context: Product ID
    - Period: Period ID
    - Forecast Quantity: Forecasted Quantity
    - Forecast Revenue: Forecasted Revenue
    - Forecast Status: Status
    - Forecast Set: Advanced Account Forecast Set Use ID
7. Specify forecast frequencies.
    1. In the Forecast Frequencies section, click **Edit**.
    2. Specify the forecast frequencies, and save your changes.
8. Specify data processing engine definitions.
    1. In the Data Processing Engine Definitions section, click **Edit**.
    2. Specify the data processing engine definitions for Advanced Account Forecasts with Opportunity Line Item Schedules prebuilt app in the Generation Definition, Regeneration Definition, Recalculation Definition, and Rollover Definition fields.
    3. Save your changes.
9. Create dimensions for the forecast set.
    1. Expand the Forecast Dimensions section, and click **New**.
    2. Create a forecast dimension with Product dimension and Product ID (Product) forecast fact dimension field.
    3. Save your changes.
    4. Create other dimensions as appropriate.
10. Create measures for the forecast set.
    1. Expand the Forecast Measures section, and click **New**.
    2. Create a forecast measure with these details, and save your changes.
        
          
        | Forecast Measure | Forecast Fact Measure Field | Measure Type |
        | --- | --- | --- |
        | 1 | Opportunity Quantity | Quantity |
        | 2 | Opportunity Revenue | Revenue |
    3. Create other measures as appropriate.
11. Create forecast measure groups, forecast adjustment periods, and forecast formula as appropriate.
12. Activate the forecast set.