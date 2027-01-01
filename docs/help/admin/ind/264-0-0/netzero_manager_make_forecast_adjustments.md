---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fc25a7e22443914aff38a4924d472a4e5f4addedb6462bde1b0c61f6ce219914
title: Make Forecast Adjustments
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/netzero_manager_make_forecast_adjustments.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.netzero_manager_make_forecast_adjustments.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: dc4cb09dc6a1f0bf7a99f43a4f37d091a1bdda542624cb7b8efb0095eb9bef84
description: Adjust advanced account forecast values during the adjustment period defined by the admin for your user profile.
products:
  - Net Zero
release: "264"
---
# Make Forecast Adjustments

Adjust advanced account forecast values during the adjustment period defined by the admin for your user profile.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d16976e72">Permission Set Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Permission Set Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d16976e72 ">To enter and modify data:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d16976e72 ">
              <p>Net Zero Cloud Manager</p>
              <p> OR</p>
              <p style="margin-bottom:0;">Net Zero Cloud Admin</p>
            </td>

          </tr>
        </tbody>
      </table>

1. From Advanced Account Forecast Set Partner, click the Advanced Account Forecast Set record in the list.
2. Click the pencil icon in the cell for the period that you want to adjust.
3. Enter the new value for the measure and add an adjustment note. Ensure that the adjustment note is of type text.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-net_zero_user-264-0-0-production-enus/04b063b0-1cd5-4c6e-bb8b-aa01f864c4dc/images/icon_note.png)
    
    Note You can adjust only the forecast measures that have adjustments enabled. For a list of measures that you can update, see [Measure Types](https://help.salesforce.com/s/articleView?id=ind.netzero_manager_measure_types.htm&release=264.0.0&type=5 "To generate emissions forecasts, you must enter some measures, while others are automatically calculated.").
    
    You can upload data for the emissions activity measures by using Data Loader.
4. To update the values in the advanced account forecast fact records, run the Calculate Emissions Forecasts job.
    
    For more information about the Calculate Emissions Forecasts job, see [Run Net Zero Cloud Data Processing Engine Definition](https://help.salesforce.com/articleView?id=netzero_setup_run_net_zero_cloud_data_processing_engine_definition.htm&language=en_US).