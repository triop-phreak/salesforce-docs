---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 777ca7e61c08ede339c3d6c8d7c75746637bbed4bc4e9153e17df633b676d8dc
title: Define Timesheet Periods in Salesforce Maps
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/salesforce_maps_setup_timesheets_periods.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.salesforce_maps_setup_timesheets_periods.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 771103c57d54c881e4b7f9d27174a7d2af819d22c0e4323d097496a7fbdfa30a
description: Determine which days of activities to capture within your reps’ timesheets in Salesforce Maps. Then your reps can focus their efforts on customer visits instead of administrative tasks.
products:
  - Sales Cloud
  - Salesforce Maps
release: "264"
---
# Define Timesheet Periods in Salesforce Maps

Determine which days of activities to capture within your reps’ timesheets in Salesforce Maps. Then your reps can focus their efforts on customer visits instead of administrative tasks.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=sales.salesforce_maps_editions.htm&amp;release=264.0.0&amp;type=5" title="Identify supported Salesforce editions, user interfaces, and product areas.">View supported editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d17781e62">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d17781e62 ">To configure installed packages:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d17781e62 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Installed Packages, and then select **Installed Packages**.
2. Click **Configure** next to the Salesforce Maps package.
3. Select **Mileage Administration**.
4. Under Periods, select **Create**. Add a period name that corresponds with the interval that you select, such as weekly, biweekly, or semimonthly.
    
    ![Defined timesheet period for semi-monthly intervals](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-salesforce_maps-264-0-0-production-enus/470e31c4-9f37-44e3-aa22-ccb28226cfc9/salesforce_maps/images/maps_settings_timesheets_periods.png)
5. Specify a start date for the timesheet period. Your interval and the day on which you create the period determine available start dates.
    
    For past start dates, you’re limited to a date that includes today’s date. For example, you create your weekly timesheet period on January 12, 2025. You can select a start date as far back as January 6, 2025.
    
    For future start dates, select any date that complies with your your interval. For example, you create your semimonthly timesheet period on January 12, 2025. You can select January 16, February 1, or any other semimonthly date in the future.
6. Save your work.