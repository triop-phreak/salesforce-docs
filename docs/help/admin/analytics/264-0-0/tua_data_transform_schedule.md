---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 75891cef9f7629dd454ae1cc4ce4b79bb511062e9e20451be1f2dd3a4826d3e1
title: Schedule a Batch Data Transform
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/tua_data_transform_schedule.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.tua_data_transform_schedule.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a65578c6c2bc6a318c9afe0423e52b164902a96fa90c0606d97a7a7ad7e8fc65
description: To make sure that the most up-to-date data is available by a particular time or to run a job during non-business hours, schedule a batch data transform.
products:
  - Tableau Next
release: "264"
---
# Schedule a Batch Data Transform

To make sure that the most up-to-date data is available by a particular time or to run a job during non-business hours, schedule a batch data transform.

1. In your Tableau Next workspace, go to the **Data Transforms** section.
2. Click ![Add Node button](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-tua-264-0-0-production-enus/0be67ed5-a02c-4d29-9b74-8f51fab85e14/resources-global/analytics/images/actions_button.png) next to the data transform name, and then select **Schedule Run**. Alternatively, click the data transform name to open it in the canvas, and then click **Schedule**.
    
    ![Schedule a Batch Data Transform](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-tua-264-0-0-production-enus/0be67ed5-a02c-4d29-9b74-8f51fab85e14/tua/images/tua_data_transform_schedule.png)
3. Select the frequency and time interval.
    - Day Intervals—When you schedule a transform to run on day intervals, the schedule is based on the first day of the month.
        
        For example, on April 19, you schedule a batch data transform to run every 10 days. From the first day of the month, 10 days ahead is April 11, and 10 days after April 11 is April 21, the first date after the schedule was set on April 19.
        
        The transform runs on these dates: April 21, May 1, May 11, May 21, and May 31. The schedule resets on June 1, the first day of the month, and continues running every 10 days.
    - Hourly Intervals—When you schedule a transform to run on hourly intervals, the schedule begins at the specified start time and runs until the end of the day.
        
        For example, at 8 PM, you schedule a batch data transform to run every 4 hours beginning at 6 PM each day. The transform starts running on the day that the user creates the schedule at the first interval after 6 PM. The transform runs at these times: 10 PM, 6 PM, and 10 PM.
        
        Even though you created the schedule at 8 PM, the batch data transform runs 4 hours after the defined start time of 6 PM, which is 10 PM. The next day, it runs at 6 PM, followed by a second run at 10 PM. Because the schedule completes at the end of the day, the transform doesn't run again until the next day at 6 PM.
4. Select the start time and time zone.
    
    If a scheduled transform doesn't finish before another run is set to begin, the second instance doesn't run.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-tua-264-0-0-production-enus/0be67ed5-a02c-4d29-9b74-8f51fab85e14/images/icon_note.png)
    
    Note If you have batch data transforms created with an earlier version of the scheduler, the start times on the Record Details page are displayed in GMT, not the time zone of the user who scheduled it.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-tua-264-0-0-production-enus/0be67ed5-a02c-4d29-9b74-8f51fab85e14/images/icon_note.png)

Note When you deploy a batch data transform in a data kit, the schedule is included and transfers to the destination org automatically.