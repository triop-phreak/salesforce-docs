---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c73410f743b852dafba18159b24fe9bfdaf110cddbfd34e3bb356cd6e1c45caa
title: Create Job Shifts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/v4s_user_create_shifts.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.v4s_user_create_shifts.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 58828ef4649bd16a21fb465f7de9daebb4510428d49768ba460b47319b5d9579
description: If there are multiple dates or times when you need volunteers for a Job, you can set up Shifts so you can track which volunteers are coming when.
products:
  - Nonprofit
release: "264"
---
# Create Job Shifts

If there are multiple dates or times when you need volunteers for a Job, you can set up Shifts so you can track which volunteers are coming when.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-volunteers_for_salesforce-264-0-0-production-enus/4cd568ef-27ff-40b6-b5ec-b1ba6baac2ae/images/icon_note.png)

Note If you track volunteers by Job, but not specific dates and times, you don't have to use Shifts in V4S.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-volunteers_for_salesforce-264-0-0-production-enus/4cd568ef-27ff-40b6-b5ec-b1ba6baac2ae/images/icon_note.png)

Note Watch the Nonprofit Salesforce How-To Series video: [Create Volunteer Job Shifts](https://www.youtube.com/watch?v=J1TkNZ6d7Pw)

- **[Create a Shift](https://help.salesforce.com/s/articleView?id=sfdo.v4s_user_create_shifts.htm&release=264.0.0&type=5)**  
    Create a Shift for each date or time when you need volunteers.
- **[Clone Shifts](https://help.salesforce.com/s/articleView?id=sfdo.v4s_user_create_shifts.htm&release=264.0.0&type=5)**  
    Now that you've created one Shift, you can easily clone it. The clone feature makes it much easier to create multiple Shifts for a Job.
- **[Confirm Shifts on the Shift Calendar](https://help.salesforce.com/s/articleView?id=sfdo.v4s_user_create_shifts.htm&release=264.0.0&type=5)**  
    After you've created some Shifts, you can view them on the Shift calendar. This is a great way to visualize how things will look to prospective volunteers who visit your website.

## Create a Shift

Create a Shift for each date or time when you need volunteers.

Let's use the Spring Fling Gala Waitstaff Job as an example. You need 10 volunteers from 6 pm - 8 pm to pass appetizers and serve dinner. Then you need 6 volunteers from 8 pm - 10 pm to clear plates and serve dessert and coffee. In Volunteers for Salesforce, Shifts are located under Jobs, so you need to start on a Job record to create Shifts.

1. From the Campaign detail page, click the Related tab and go to the Volunteer Jobs related list.
2. Click the Job name. For our example, we click Waitstaff.
3. Click the Related tab and go to the Volunteer Shifts related list.
4. Click **New**.
    
    ![New button to create a shift from the Volunteer Job](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-volunteers_for_salesforce-264-0-0-production-enus/4cd568ef-27ff-40b6-b5ec-b1ba6baac2ae/volunteers_for_salesforce/images/new_shift.png)
5. Enter the Start Date & Time, Duration, and Desired # of Volunteers. (The value in Desired # of Volunteers determines how many people can sign up for the Shift on your website).
    
    ![Creating Volunteer Shift form](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-volunteers_for_salesforce-264-0-0-production-enus/4cd568ef-27ff-40b6-b5ec-b1ba6baac2ae/volunteers_for_salesforce/images/volunteer_shift_waitstaff.png)
6. Click **Save**.

## Clone Shifts

Now that you've created one Shift, you can easily clone it. The clone feature makes it much easier to create multiple Shifts for a Job.

1. From the Volunteer Job page, in the Volunteer Shifts related list, click the Shift ID of the Shift to clone.
    
    ![Shift ID highlighted on the Volunteer Shifts related list](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-volunteers_for_salesforce-264-0-0-production-enus/4cd568ef-27ff-40b6-b5ec-b1ba6baac2ae/volunteers_for_salesforce/images/volunteer_shifts_click_name.png)
2. Click **Clone**.
    
    ![Clone button on the Volunteer shift](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-volunteers_for_salesforce-264-0-0-production-enus/4cd568ef-27ff-40b6-b5ec-b1ba6baac2ae/volunteers_for_salesforce/images/volunteer_shift_clone.png)
3. Change the times, duration, and number of volunteers as needed.
4. Click **Save**.
5. Repeat this process to create as many Shifts as you need for the Job.
6. To review the Shifts you created, click the name of the Volunteer Job and go to the Volunteer Shifts related list.
    
    ![Volunteer Shifts listed on the Volunteer Job record](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-volunteers_for_salesforce-264-0-0-production-enus/4cd568ef-27ff-40b6-b5ec-b1ba6baac2ae/volunteers_for_salesforce/images/volunteer_shifts.png)

Now you can repeat this process to create Shifts for each of your Jobs.

## Confirm Shifts on the Shift Calendar

After you've created some Shifts, you can view them on the Shift calendar. This is a great way to visualize how things will look to prospective volunteers who visit your website.

1. Click the Shift Calendar tab.
2. You can use the Campaign and/or Volunteer Job drop-downs to filter the calendar so that it only shows events for a certain Campaign or Job.
3. Use the arrows to scroll to the month of your event (for the Spring Fling Gala, we'll scroll to May 2017). You can click the week button to get a closer view of the Shifts.
    
    ![Shifts on Volunteer Shift Calendar](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-volunteers_for_salesforce-264-0-0-production-enus/4cd568ef-27ff-40b6-b5ec-b1ba6baac2ae/volunteers_for_salesforce/images/volunteer_shift_calendar_with_shifts.png)
4. Mouse over the different Shifts. You see the number of confirmed volunteers and the number of volunteer positions still available.
5. Click the **Roster** link on a Shift to view the Volunteer Roster report, which shows a list of the volunteers for the Shift.

Now that you know all the ins and outs of planning a one-time event in V4S, you're ready to staff events with all the skills and passion that your volunteers bring.