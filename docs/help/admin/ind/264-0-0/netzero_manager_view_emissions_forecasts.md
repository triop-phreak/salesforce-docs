---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 792d287d1f540c377c3d772ba0ab1c90656868a34696b2a092d9a78ffd85ca22
title: View Emissions Forecasts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/netzero_manager_view_emissions_forecasts.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.netzero_manager_view_emissions_forecasts.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 61b4ea2a37308de8ad42482901316c3294d1ee80436b33b98d8d537268c50d4a
description: View emissions forecasts for your account and make the necessary adjustments.
products:
  - Net Zero
release: "264"
---
# View Emissions Forecasts

View emissions forecasts for your account and make the necessary adjustments.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d30551e72">Permission Set Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Permission Set Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d30551e72 ">To enter and modify data:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d30551e72 ">
              <p>Net Zero Cloud Manager</p>
              <p> OR</p>
              <p style="margin-bottom:0;">Net Zero Cloud Admin</p>
            </td>

          </tr>
        </tbody>
      </table>

To view the emissions forecast set records

1. From Advanced Account Forecast Set Partner, click the Advanced Account Forecast Set record in the list.
2. The Advanced Account Forecast Set record includes account, emissions activity, measures, and yearly periods.
3. To view the records for selected measures that are part of a measure group, select a measure group from the Measure Group field. For example, select **Only Revenue** to view forecasts specific to the revenue measures that are part of that group.
4. If you want to view the forecast data for all periods, click **Show All Periods**.
5. If the forecast data spans multiple rows, to navigate between pages, click the forward and back arrows.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-net_zero_user-264-0-0-production-enus/04b063b0-1cd5-4c6e-bb8b-aa01f864c4dc/images/icon_note.png)
    
    Note To view the latest forecast data for your account, wait for the data processing engine job runs to complete. The Advanced Account Forecast Set Partner records display data only after they’re completed.