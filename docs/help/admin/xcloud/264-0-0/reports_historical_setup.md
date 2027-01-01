---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 519bfc90b380f8b32a3cd403d4eb3987c148bdab15440e2ea9c3b7f36843f2a9
title: Set Up Historical Trend Reporting
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/reports_historical_setup.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.reports_historical_setup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0f604d55f79fd0b4ef614070c4f562cf0ce6de060517f14026a613a21fa0baf2
description: Historical trend reporting allows you to track how field values have changed over time.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Set Up Historical Trend Reporting

Historical trend reporting allows you to track how field values have changed over time.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Enhanced Folder Sharing</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d71863e78">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d71863e78 ">To create, edit, and delete reports in private folders: </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d71863e78 ">Create and Customize Reports</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d71863e78 ">To create, edit, and delete reports in public and private folders: </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d71863e78 ">Report Builder</td>

          </tr>
        </tbody>
      </table>

When setting up historical trend reporting, keep in mind that retaining historical data increases storage requirements. For effective historical reports, you need enough data for meaningful results but not so much that you risk exceeding space limits. Consider which fields contain useful historical data and which you can omit.

The effect of historical reporting on amount of data depends on the way your organization works. For example, historical trending data for the Status field on the Opportunity object takes up more space if the record changes one time per week vs one time per month.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_note.png)

Note If any of your trended objects is in danger of exceeding the data limit, your organization administrator receives an email alert.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_note.png)

Note Historical trend reports are also called historical tracking reports.

1. From Setup, enter Historical Trending in the Quick Find box, then select **Historical Trending**.
2. Select the object that you want to do historical trend reporting on.
    
    You can select Opportunities, Cases, Forecasting Items, and up to 3 custom objects.
3. Select **Enable Historical Trending**.
4. To narrow down the amount of data that’s captured for historical trend reporting, use the filters under **Configure Data**.
    
    You can narrow down historical data for Opportunities, Cases, and custom objects. For Forecasting Items, the available data is selected for you.
    
    For example, to reduce the data stored for Opportunities reports, you can forego historical tracking on deals that aren’t active opportunities by setting Stage not equal to Closed.
5. Under **Select Fields**, choose up to 8 fields to make available for historical trend reporting. For Opportunities reporting, 5 fields are preselected: Amount, Close Date, Forecast Category, Probability, and Stage. You can add 3 more. For Forecasting, all 8 available fields are pre-selected.
6. Click **Save**.

After you enable historical trending, a new report type is available when you create future reports. For example, if Opportunities is enabled for historical trending, a new report called “Opportunities with Historical Trending” is available when you create a report. If you enable historical trending on a new field, that field is automatically added to the historical trending report layout.

For opportunities, historical data is collected even if historical trending isn’t enabled. If historical trending is enabled, the historical reports include all the data for the specified time range, including data from prior to when historical trending was enabled. The collection is subject to data limits for historical trend reporting.

When you turn off historical trending, keep these points in mind.

- In Developer Edition orgs, you can’t turn off historical trending on a custom field that is part of a released managed package. This is to avoid issues that arise during subsequent installations of the package. To turn off tracking on a custom field that is part of an unreleased version of a managed package in a Developer Edition org, contact Salesforce support.
- Turning off historical trending for a field hides the historical data for that field. If you re-enable historical trending, historical data for the field can be viewed again, including data created after historical trending was turned off.
- Turning off historical trending for an object causes all historical data and configuration settings to be deleted for that object. The object’s historical trending report type and any reports that have been created with it are also deleted.
- If you turn off historical trending for a field and delete it, the field’s historical data is no longer available even if you re-enable historical trending.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_note.png)

Note

- The historical fields available to each user depend on the fields that user can access. If your permissions change and you can no longer see a given field, that field’s historical data also becomes invisible.
- Each historical field has the same field-level security as its parent field. If the field permissions for the parent field change, the historical field’s permissions change accordingly.

#### See Also

- [_Historical Trend Report Limits, Limitations, and Allocations_](https://help.salesforce.com/s/articleView?id=analytics.rd_reports_dashboards_limits.htm&language=en_US)