---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0d06f128fa09ecd192be35d533a06ff8bb18a008a0415a4711ee2da4c2c29333
title: Schedule a Batch Data Transform
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_batch_transform_schedule.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_batch_transform_schedule.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e0f7b7273d7d47e0b0559a816fcf8af0de2efe801fac5690d1105e6edbddcc29
description: To ensure that the most up-to-date data is available by a particular time or to run a job during non-business hours, schedule a batch data transform.
products:
  - Data 360
release: "264"
---
# Schedule a Batch Data Transform

To ensure that the most up-to-date data is available by a particular time or to run a job during non-business hours, schedule a batch data transform.

Schedule the transform from the Data Transform list, or from the builder while you create or edit it.

1. Do one of the following.
    - In Data Transforms, from Recently Viewed, click ![Actions button](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/resources-global/analytics/images/bi_button_menu.png) next to the data transform name, and select **Schedule**.
    - In the builder, click **Schedule** in the header.
2. Under Run Mode, click **Scheduled**.
3. Select the frequency and time interval.
    - Day Intervals—When you schedule a transform to run at an interval of days, the schedule is based on the first day of the month.
        
        For example, on April 19, you schedule a batch data transform to run every 10 days. From the first day of the month, 10 days ahead is April 11, and 10 days after the 11th is April 21, the first date to occur after the schedule was set on April 19.
        
        The transform runs on these dates: 4/21, 5/1, 5/11, 5/21, and 5/31. On 6/1, the schedule resets on the first day of the month and continues running every 10 days.
    - Hourly Intervals—When you schedule a transform to run at an interval of hours, the schedule begins at the start time specified and runs until the end of the day.
        
        For example, at 8 PM, you schedule a batch data transform to run every 4 hours, beginning at 6 PM on each day. The transform starts running on the day that the user creates the schedule at the first interval after 6 PM. The transform runs at these times: 10 PM, 6 PM, and 10 PM.
        
        Even though you created the schedule at 8 PM, the batch data transform runs 4 hours after the defined start time of 6 PM, which is 10 PM. The next day, it runs at 6 PM, followed by a second run at 10 PM. Because the schedule completes at the end of the day, the transform doesn’t run again until the next day at 6 PM.
4. Select the start time and time zone.
    
    If a scheduled transform doesn’t finish before another run is set to begin, the second instance doesn’t run.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/images/icon_note.png)
    
    Note If you have batch data transforms created with an earlier version of the scheduler, the start times on the Record Details page are displayed in GMT, not the time zone of the user who scheduled it.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/images/icon_note.png)

Note When you deploy a batch data transform in a data kit, the schedule is included and transfers to the destination org automatically.