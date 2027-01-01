---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d9fb05d2a13a594734ef6f65360fcbb7d41d96107bda18230cd48fc091b4509b
title: Export an Intelligent Forecast
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/fwm_export_intelligent_forecast.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.fwm_export_intelligent_forecast.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 08864b1a213c50d056e89f9c8126a32e86448dab2ebfe0764bc1bc3222a1a8f7
description: Export your intelligent forecast as a CSV file.
products:
  - Public Sector
  - Service Cloud
release: "264"
---
# Export an Intelligent Forecast

Export your intelligent forecast as a CSV file.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.fwm_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the Salesforce user interfaces, editions, and add-ons that support Frontline Workforce Management.">View supported editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d1291e58">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d1291e58 ">To view, create, edit, and delete intelligent forecasts:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d1291e58 ">Workforce Management Analyst AND Workforce Management Planner</td>

          </tr>
        </tbody>
      </table>

Your export can't exceed 40,000 records. If your export reaches this limit, filter your data further, and try the export again.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-frontline_workforce_management-264-0-0-production-enus/d22edc79-799f-4041-acc7-23f2194b6c6d/images/icon_note.png)

Note You can't export an intelligent forecast that uses a monthly interval.

1. From the App Launcher, open **Intelligent Forecasts**.
2. Open the forecast that you want to export.
3. Click **Export**.
4. Click **Export** to confirm.

The CSV file downloads to your default downloads folder.