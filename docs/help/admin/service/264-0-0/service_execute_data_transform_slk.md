---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 32193d8ca5c9ec22cdca21e443ab0cf4818cc01850cc0e2f689ede8e07b13a07
title: Execute a Data Transform for Self Learning Knowledge
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/service_execute_data_transform_slk.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.service_execute_data_transform_slk.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c0f3fa73eada36d1ca3f147bf53b401c94adb992e37930b93114ddbad5cb9524
description: Manually run a batch data transform after setting up Customer Signals Intelligence so Self Learning Knowledge always has the most up-to-date analytical insights.
products:
  - Service Cloud
  - Service Intelligence
release: "264"
---
# Execute a Data Transform for Self Learning Knowledge

Manually run a batch data transform after setting up Customer Signals Intelligence so Self Learning Knowledge always has the most up-to-date analytical insights.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d2287e38">User permission sets Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User permission sets Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d2287e38 ">To create batch data transforms:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d2287e38 ">
              <p style="margin-bottom:0;">Data Cloud Architect</p>
            </td>

          </tr>
        </tbody>
      </table>

Data transforms process the underlying data that Self Learning Knowledge uses to generate recommendations. Without a data transform that runs on a regular schedule, your recommendations become stale.

1. In Data Cloud, on the Data Transforms tab, click the **Actions** button next to the data transform you created when setting up Customer Signals Intelligence (Clustering Data Transform). Select **Run**.
    
    Running the data transform immediately after setup helps Self Learning Knowledge begin processing data before the first scheduled run occurs.
2. In Data Transforms, from **Recently Viewed**, click the **Actions** button next to the data transform name, and select **Schedule**.
3. Under **Run Mode**, click **Scheduled**.
4. Select the frequency and time interval.
    
    For Self Learning Knowledge, we suggest a monthly frequency so recommendations always reflect current data.
    
    If you schedule a transform to run at an interval of days, the schedule is based on the first day of the month. Schedule a transform to run at an hourly interval, and the schedule begins at the start time and runs until the end of the day.
    
    The latest you can select a time interval for is one year ago from the current date.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-customer_experience_intelligence-264-0-0-production-enus/bc445101-86f1-4f87-866a-b02f744e34e3/images/icon_note.png)
    
    Note Overlapping scheduled transforms results in the second transform getting canceled.
5. Select the start time and time zone, and then save the schedule.