---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 80f1edd10cdecb18fc0024406f1d86acd81825af22b59e35a179f33c926e238f
title: Sign Up a Recurring Volunteer using Volunteer Recurrence Schedules
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/v4s_user_recurring_volunteer_vrs.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.v4s_user_recurring_volunteer_vrs.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6a5378d9842d5318e7fcf102cb3da0528e7d913af9a2eb0c84bd486a9891b33b
description: When you have ongoing Jobs (created using a Job Recurrence Schedule), you may be lucky enough to have dedicated volunteers who want to sign up for Shifts on a regular basis. You can use the Volunteers for Salesforce Volunteer Recurrence Schedule to easily set up a recurring schedule for a regular volunteer. You can specify when the schedule starts and ends, and which days of the week and month the volunteer wants to work.
products:
  - Nonprofit
release: "264"
---
# Sign Up a Recurring Volunteer using Volunteer Recurrence Schedules

When you have ongoing Jobs (created using a Job Recurrence Schedule), you may be lucky enough to have dedicated volunteers who want to sign up for Shifts on a regular basis. You can use the Volunteers for Salesforce Volunteer Recurrence Schedule to easily set up a recurring schedule for a regular volunteer. You can specify when the schedule starts and ends, and which days of the week and month the volunteer wants to work.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-volunteers_for_salesforce-264-0-0-production-enus/4cd568ef-27ff-40b6-b5ec-b1ba6baac2ae/images/icon_note.png)

Note Watch the Nonprofit Salesforce How-To Series video: [Create a Recurring Volunteer Schedule](https://www.youtube.com/watch?v=RKq7LdDlQPw).

1. Click the Volunteer Jobs tab, then select a Job that has multiple Shifts that were created using a Job Recurrence Schedule.
2. Click the Related tab.
3. In the Volunteer Recurrence Schedules related list, click **New Volunteer Recurrence Schedule**.
4. Optionally, copy the Job's recurrence schedule by selecting it from the Job Recurrence Schedule drop-down.
    
    ![Copy schedule to VRS from JRS](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-volunteers_for_salesforce-264-0-0-production-enus/4cd568ef-27ff-40b6-b5ec-b1ba6baac2ae/volunteers_for_salesforce/images/copy_jrs.png)
5. Enter the Contact's name. You can use the lookup to search for the Contact.
6. Update the start date, end date, and duration as necessary. Although the Job is ongoing, the volunteer may want to participate for a certain time period.
7. For the Volunteer Hours Status, select Confirmed.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-volunteers_for_salesforce-264-0-0-production-enus/4cd568ef-27ff-40b6-b5ec-b1ba6baac2ae/images/icon_note.png)
    
    Note When you select a Status of Confirmed or Completed, the Volunteer Status field on the Contact is automatically updated to Active.
    
    ![VRS information](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-volunteers_for_salesforce-264-0-0-production-enus/4cd568ef-27ff-40b6-b5ec-b1ba6baac2ae/volunteers_for_salesforce/images/vrs_info.png)
8. Update the days of the week and weekly occurrence as needed. For example, if the Job occurs every Monday, but the volunteer can only make it every other Monday, you can make that change here.
    
    ![VRS days of the week and weekly occurrence](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-volunteers_for_salesforce-264-0-0-production-enus/4cd568ef-27ff-40b6-b5ec-b1ba6baac2ae/volunteers_for_salesforce/images/vrs_days_of_week.png)
9. Enter the number of volunteers. This will typically be 1, unless the volunteer represents a group of people.
10. Click **Save**. You'll see the Volunteer Recurrence Schedule details.

If you want to see the results of your hard work, click on the Job name in the Volunteer Recurrence Schedule details. Back on the Job detail page, click Related, then check out the Volunteer Hours list. You should see the upcoming scheduled hours you just created.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-volunteers_for_salesforce-264-0-0-production-enus/4cd568ef-27ff-40b6-b5ec-b1ba6baac2ae/images/icon_note.png)

Note To avoid duplicate Hours, create partial Volunteer Recurrence Schedules that don't overlap within a Job Recurrence Schedule.

![Scheduled shifts on the Volunteer Hours related list](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-volunteers_for_salesforce-264-0-0-production-enus/4cd568ef-27ff-40b6-b5ec-b1ba6baac2ae/volunteers_for_salesforce/images/vrs_vol_hours.png)