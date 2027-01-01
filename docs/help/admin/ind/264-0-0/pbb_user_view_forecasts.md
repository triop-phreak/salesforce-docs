---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f08b52323a1ba957a1cab690310654ec6a031f715991a99b5bb4406b8544fada
title: View Program Based Business Forecasts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/pbb_user_view_forecasts.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.pbb_user_view_forecasts.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 32f7b59bc9c7bc53166adc51991269b5d38a0c7e51c92f15da05fa12aaa9d6d5
description: View forecasts for your manufacturing programs. You can view manufacturing program, manufacturing program variant, and manufacturing program component forecasts.
products:
  - Manufacturing
release: "264"
---
# View Program Based Business Forecasts

View forecasts for your manufacturing programs. You can view manufacturing program, manufacturing program variant, and manufacturing program component forecasts.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d49379e69">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d49379e69 ">To view the forecast grid:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d49379e69 ">Program Based Business permission set</td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select **Manufacturing Programs**.
2. To view a specific list of Manufacturing Programs, select a list view. List views show whether a Manufacturing Program is active or inactive.
3. To view details, click a Manufacturing Program name.
4. Use the Forecast dropdown to view program, program variant, or component forecasts. For example, select Program Forecast Set to view the program forecasts for the Zylic Program for 2 years manufacturing program.
    
    Program Forecast
    
    ![Manufacturing program forecasts](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-manufacturing-264-0-0-production-enus/ad85a6ab-9a3d-4896-a5a7-95e41aa58ef2/manufacturing/images/238_pbb_program_forecast_grid.png)
    
    Program Variant Forecast
    
    ![Manufacturing program variant forecasts](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-manufacturing-264-0-0-production-enus/ad85a6ab-9a3d-4896-a5a7-95e41aa58ef2/manufacturing/images/238_pbb_variant_forecast_grid.png)
    
    Program Component Forecast
    
    ![Manufacturing program component forecasts](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-manufacturing-264-0-0-production-enus/ad85a6ab-9a3d-4896-a5a7-95e41aa58ef2/manufacturing/images/238_pbb_component_forecast_grid.png)
5. If the forecast data spans multiple rows, use the forward and back arrows to navigate between pages.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-manufacturing-264-0-0-production-enus/ad85a6ab-9a3d-4896-a5a7-95e41aa58ef2/images/icon_note.png)
    
    Note If you want to update the forecast data for a Manufacturing Program record in Draft status, first change the record status to Active.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-manufacturing-264-0-0-production-enus/ad85a6ab-9a3d-4896-a5a7-95e41aa58ef2/images/icon_note.png)
    
    Note To view the component forecasts, wait for the data processing engine runs to complete.

#### See Also

- [Filter Manufacturing Program Forecasts](https://help.salesforce.com/s/articleView?id=ind.pbb_user_filter_records.htm&release=264.0.0&type=5 "You can filter the manufacturing program forecast records by dimensions and by time period.")
- [Make Adjustments to Manufacturing Program Component Forecasts](https://help.salesforce.com/s/articleView?id=ind.pbb_user_forecast_adjustments.htm&release=264.0.0&type=5 "You can adjust the component forecast values during the adjustment period defined by the admin for your user profile.")