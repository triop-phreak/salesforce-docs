---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cae8a8dd50860d144e8021f1c7af99ef585f186e3f2a273da8466ad104c966c7
title: Create an Ongoing Job
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/v4s_user_create_ongoing_job.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.v4s_user_create_ongoing_job.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 06747bcd807552c7abe26b4982609e096f179073d688ba81dfca91a403db5014
description: When you have Jobs with multiple Shifts occurring in the future, you need an easy way to automate the creation of those Shifts. (It would be tedious to manually enter each one!) Volunteers for Salesforce' Job Recurrence Schedules do the work for you.
products:
  - Nonprofit
release: "264"
---
# Create an Ongoing Job

When you have Jobs with multiple Shifts occurring in the future, you need an easy way to automate the creation of those Shifts. (It would be tedious to manually enter each one!) Volunteers for Salesforce' Job Recurrence Schedules do the work for you.

But first, you need to set up the ongoing Job:

1. From the Campaign detail page, click the Related tab.
2. On the Volunteer Jobs related list, click **New**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-volunteers_for_salesforce-264-0-0-production-enus/4cd568ef-27ff-40b6-b5ec-b1ba6baac2ae/images/icon_note.png)
    
    Note If you wandered away from the Campaign, you can also go to the Volunteer Jobs tab and click **New**. You'll just need to select the Campaign.
3. Enter a Job name.
4. Select the **Ongoing** checkbox to indicate that this Job is ongoing. Keep in mind that this checkbox is mostly for reporting purposes and you still need to set up a Job Recurrence Schedule to actually implement recurring Shifts for this Job.
5. Select **Display on Website**. Selecting this option ensures that the Job will show up on your website.
6. Enter description information. The Job description appears on the website, so make it as appealing as possible. You can use formatting, pictures, and links to jazz up the listing.
    
    ![Create a new volunteer job](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-volunteers_for_salesforce-264-0-0-production-enus/4cd568ef-27ff-40b6-b5ec-b1ba6baac2ae/volunteers_for_salesforce/images/new_volunteer_job_recurr.png)
7. Enter the location.
    
    The Location Street, Location City, Location State/Province, and Location Zip/Postal Code fields integrate with Google Maps, if you have it enabled. Admins can also configure V4S to display a corresponding map on your website. See [Customize the Volunteer Job Listing Page](https://help.salesforce.com/s/articleView?id=sfdo.v4s_setup_customize_job_listings.htm&release=264.0.0&type=5 "Customize the contents of the Volunteer Job Listing page, and make it look and feel like an integral part of your website.") for more information.
8. Enter any additional location information, for example, written instructions and a map to the event.
    
    ![Entering location information for a new volunteer job](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-volunteers_for_salesforce-264-0-0-production-enus/4cd568ef-27ff-40b6-b5ec-b1ba6baac2ae/volunteers_for_salesforce/images/new_volunteer_job_recurr_location.png)
9. Optionally, link to a page on your website to provide more information. Highlight the text you want to link, click the link icon in the toolbar, and enter the URL.
10. Click **Save**. The new Job appears on the Campaign's Volunteer Jobs related list.

Now that you've got an ongoing Job, you can set up the Job Recurrence Schedule.