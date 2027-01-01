---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5f71a8653e169e8d23c0b7bb5a846ec38cb8285808782f885af2cc24f0d3982f
title: Create a Forecast Set for Program Based Business
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/pbb_create_forecast_sets_task.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.pbb_create_forecast_sets_task.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ea4347f55262ed1d121e87fbd576597b60e4c37de5b33493c6bb0f6cc6d9bff0
description: Forecast Sets are the primary building blocks required to generate 360-degree forecasts. Forecast sets contain the necessary configuration information to generate manufacturing program forecasts. Create three separate forecast sets for your manufacturing program, manufacturing program variant, and manufacturing program component forecasts.
products:
  - Manufacturing
release: "264"
---
# Create a Forecast Set for Program Based Business

Forecast Sets are the primary building blocks required to generate 360-degree forecasts. Forecast sets contain the necessary configuration information to generate manufacturing program forecasts. Create three separate forecast sets for your manufacturing program, manufacturing program variant, and manufacturing program component forecasts.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d110299e69">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d110299e69 ">To create forecast sets:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d110299e69 ">Advanced Account Forecasting permission set</td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Manufacturing, and then select **Advanced Account Forecasting**.
2. Navigate to the Forecast Sets tab.
3. Click **New**, specify these details, and then save your work.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d110299e131">Field</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d110299e134">Description</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d110299e131 ">Name</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d110299e134 ">Unique name of the forecast set. For example, Component Forecast Set. </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d110299e131 ">Period Group</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d110299e134 ">Period group associated with the forecast set. For more information on how to create
                  a period group, see <a href="https://help.salesforce.com/s/articleView?id=ind.pbb_create_period_groups_task.htm&amp;release=264.0.0&amp;type=5" title="Before you create forecast sets for Program Based Business, create period groups for your forecasts. Period groups contain details of periods for which forecasts are generated. You can generate forecasts for past or future periods by specifying the start period. Forecast periods can be of month, quarter, or year type. You can also define the number of forecast periods that must be displayed at any given time.">Create a Period Group for Program Based Business</a>.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d110299e131 ">Forecast Fact Object</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d110299e134 ">
                  <p>Specify which forecast fact object to use to store forecast data for this forecast
                    set. Program Based Business includes three out-of-the-box forecast fact objects: </p>
                  <ul>
                    <li>Manufacturing Program Forecast Fact</li>
                    <li>Manufacturing Program Variant Forecast Fact</li>
                    <li>Manufacturing Program Component Forecast Fact</li>
                  </ul>
                  <p style="margin-bottom:0;">For example, if you're creating a forecast set for component forecasts, select
                    Manufacturing Program Component Forecast Fact.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d110299e131 ">Description</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d110299e134 ">Description of the forecast set.</td>

              </tr>
            </tbody>
          </table>
    
    ![Create forecast set for component forecasts](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-manufacturing-264-0-0-production-enus/ad85a6ab-9a3d-4896-a5a7-95e41aa58ef2/manufacturing/images/238_pbb_component_forecast_set.png)
    
    ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-manufacturing-264-0-0-production-enus/ad85a6ab-9a3d-4896-a5a7-95e41aa58ef2/images/icon_important.png)
    
    Important Ensure that the period group type, and calculation and rollover frequencies, of the forecast set for manufacturing program, manufacturing program variant, and manufacturing program component forecasts are same.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-manufacturing-264-0-0-production-enus/ad85a6ab-9a3d-4896-a5a7-95e41aa58ef2/images/icon_note.png)
    
    Note
    
    - The Forecast Formula section in a Program Based Business specific forecast set has no significance and is not used in forecast calculations.
    - A forecast set is created in an inactive state. After you define all the building blocks as described in [Configure a Forecast Set for Program Based Business](https://help.salesforce.com/s/articleView?id=ind.pbb_create_building_blocks_task.htm&release=264.0.0&type=5 "Define forecast fact object field mappings, forecast frequencies, and data processing engine definitions for the forecast set. Also define adjustment periods to provide different stakeholders an option to modify forecast data based on their insights into market conditions, growth in either a specific product or industry segment, and any other trends."), you can activate the forecast set. You must deactivate a forecast set before making any changes to it.

1. **[Configure a Forecast Set for Program Based Business](https://help.salesforce.com/s/articleView?id=ind.pbb_create_building_blocks_task.htm&release=264.0.0&type=5)**  
    Define forecast fact object field mappings, forecast frequencies, and data processing engine definitions for the forecast set. Also define adjustment periods to provide different stakeholders an option to modify forecast data based on their insights into market conditions, growth in either a specific product or industry segment, and any other trends.