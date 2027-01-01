---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 32804704c23d819ac9f2dc64d071ed413480a5751f60c94d98ac3e7b718f43eb
title: Manage Data 360 Segment Schedules
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_manage_segment_schedules.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_manage_segment_schedules.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4ed70c98bfb29265829b1d6a856813306a6ab0806096fc8e84dc81b04bc6f145
description: The segment scheduling options provide you with granular control over segment publish frequency. You can schedule your segments to run at the frequency that best suits your needs.
products:
  - Data 360
release: "264"
---
# Manage Data 360 Segment Schedules

The segment scheduling options provide you with granular control over segment publish frequency. You can schedule your segments to run at the frequency that best suits your needs.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>All Editions</strong> supported by Data 360. See <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_dc_editions.htm&amp;release=264.0.0&amp;type=5" title="Data 360 is available in several supported Salesforce editions. Some Data 360 features also require additional licenses.">Data 360 edition availability</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d155846e69">Permission Sets Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Permission Sets Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d155846e69 ">To schedule a publish:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d155846e69 ">
              <p>Any one of these permission sets:</p><a name="c360_a_manage_segment_schedules__ul_jjg_cpm_d2c"><!-- --></a>
              <ul id="c360_a_manage_segment_schedules__ul_jjg_cpm_d2c">
                <li>Data Cloud Architect</li>

                <li>Data Cloud Activation Manager</li>

                <li>Data Cloud Activation Specialist</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

[Create a Standard Segment in Data 360](https://help.salesforce.com/s/articleView?id=data.c360_a_create_a_segment.htm&release=264.0.0&type=5 "Create a standard segment based on a data model object and then publish the segment to activation targets."). Then, schedule it based on your needs.

## Schedule a Standard Publish

1. After entering the segment details, select **Standard Publish** for publish type.
2. For Run Mode, select **Schedule**.
3. For Frequency, select how often to publish the segment. You can publish daily, weekly, or monthly.
4. If you selected **Daily** frequency, complete these substeps:
    1. Choose 12 hours or 24 hours from the dropdown to set the interval.
    2. Enter the **Start Date** and **Start Time** to begin the schedule.
    3. Select the days of the week to run the publish.
    4. (Optional) To set an end date, select **At a time**, and enter the **End Date** and **End Time**.
5. If you selected **Weekly** frequency, complete these substeps:
    1. Enter the number of weeks to determine how often to run the publish.
    2. Enter the **Start Date** and **Start Time** to begin the schedule.
    3. Select the day of the week to run the publish.
    4. (Optional) To set an end date, select **At a time** from the **End** dropdown, and enter the **End Date** and **End Time**.
6. If you selected **Monthly** frequency, complete these substeps:
    
    1. Enter the number of months to determine how often to run the publish (up to 24 months).
    2. Choose the day of the month by selecting **On day** and entering the specific day, or select **On last day** to schedule it for the last day of the month.
    3. Enter the **Start Date** and **Start Time** to begin the schedule.
    4. (Optional) To set an end date, select **At a time**, and enter the **End Date** and **End Time**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/images/icon_note.png)
    
    Note If you select day 29, 30, or 31 for scheduling and the selected month doesn't include that day (for example, February or months with 30 days), the segment publish is skipped for that month.
7. Save the segment.

## Schedule a Rapid Publish

1. After entering the segment details, select **Rapid Publish** for publish type.
2. For Run Mode, select **Schedule**.
3. For Frequency, **Daily** is selected by default.
4. Choose **one** hour or **four** hours from the dropdown to set the interval.
5. Enter the From and To time to determine the duration within the day to run the publish.
6. Enter the **Start Date** and **Start Time** to begin the schedule.
7. Select the days of the week to run the publish.
8. (Optional) To set an end date, select **At a time**, and enter the **End Date** and **End Time**.
9. Save the segment.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/images/icon_note.png)

Note To ensure your segment's final refresh runs, set the **End Time** to be after the calculated final refresh time. If your schedule's End Time is identical to a refresh time (for example, a 24-hour refresh ending at `T15:00Z` and an End Time of `T15:00Z`), the system prioritizes expiration, and that final refresh is skipped.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/images/icon_note.png)

Note When you update the scheduled publish date and time, the **Next Publish Date Time** field isn't updated immediately on the segment record page. The value is recalculated and updated only after the next publish is complete.

You can view this schedule on the segment details page.