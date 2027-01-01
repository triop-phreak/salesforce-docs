---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f7dc1cc0bd9bb85f5c5a6d959e8e7b791eb7a7173e20411def58d64978345958
title: Create Jobs
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/v4s_user_create_jobs.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.v4s_user_create_jobs.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f84e0ff18ca52105974a9f7bf2fcb3e8ed833816742d25799e2ba5e02fae1cf8
description: Jobs represent the next level down in your structure. Before you start creating Jobs, it's a good idea to jot down exactly what Jobs and Shifts you need to fill.
products:
  - Nonprofit
release: "264"
---
# Create Jobs

Jobs represent the next level down in your structure. Before you start creating Jobs, it's a good idea to jot down exactly what Jobs and Shifts you need to fill.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-volunteers_for_salesforce-264-0-0-production-enus/4cd568ef-27ff-40b6-b5ec-b1ba6baac2ae/images/icon_note.png)

Note Watch the Nonprofit Salesforce How-To Series video: [Create Volunteer Jobs](https://www.youtube.com/watch?v=UWIOwlaDexM)

For example:

![Handwritten list of the jobs for a campaign](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-volunteers_for_salesforce-264-0-0-production-enus/4cd568ef-27ff-40b6-b5ec-b1ba6baac2ae/volunteers_for_salesforce/images/list_of_jobs.png)

- **[Create a Job](https://help.salesforce.com/s/articleView?id=sfdo.v4s_user_create_jobs.htm&release=264.0.0&type=5)**  
    Create a Job for each volunteer opportunity that goes along with your Campaign.
- **[Clone a Job](https://help.salesforce.com/s/articleView?id=sfdo.v4s_user_create_jobs.htm&release=264.0.0&type=5)**  
    Once you've created one Job, you can clone it to create more. The clone feature makes it much easier (and faster) to create multiple Jobs for one event.

## Create a Job

Create a Job for each volunteer opportunity that goes along with your Campaign.

1. From the volunteer Campaign you just created, go to the Volunteer Jobs related list and click **New**.
    
    ![New button on the Volunteer Hobs related list](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-volunteers_for_salesforce-264-0-0-production-enus/4cd568ef-27ff-40b6-b5ec-b1ba6baac2ae/volunteers_for_salesforce/images/campaign_new_job_rel_list.png)
    
    If you wandered away from the Campaign, simply click the Campaigns tab and click the Campaign name to get to the page above.
2. Enter the name of the Job.
3. Select Display on Website. This checkbox will come into play later when you set up website integration.
4. Enter description information. The Job description appears on the website, so make it as appealing as possible. You can use formatting, pictures, and links to jazz up the listing.
    
    ![New volunteer job form](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-volunteers_for_salesforce-264-0-0-production-enus/4cd568ef-27ff-40b6-b5ec-b1ba6baac2ae/volunteers_for_salesforce/images/new_volunteer_job.png)
5. Enter the location. The Location Street, Location City, Location State/Province, and Location Zip/Postal Code fields integrate with Google Maps, if you have it enabled. Admins can also configure V4S to display a corresponding map on your website. See [Customize the Volunteer Job Listing Page](https://help.salesforce.com/s/articleView?id=sfdo.v4s_setup_customize_job_listings.htm&release=264.0.0&type=5 "Customize the contents of the Volunteer Job Listing page, and make it look and feel like an integral part of your website.") for more information.
6. Enter any additional location information, for example, written instructions and a map to the event (in case your Admin hasn't enabled the Google Maps integration mentioned in the previous step).
7. Optionally, link to a page on your website to provide more information. Highlight the text you want to link, click the link icon in the toolbar, and enter the URL.
    
    ![Adding link to your Location Information](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-volunteers_for_salesforce-264-0-0-production-enus/4cd568ef-27ff-40b6-b5ec-b1ba6baac2ae/volunteers_for_salesforce/images/new_volunteer_job_location.png)
8. Click **Save**.

If your Campaign has more than one Job, you can either create each one using the process we just outlined or [clone the Job](https://help.salesforce.com/s/articleView?id=sfdo.v4s_user_create_jobs.htm&release=264.0.0&type=5 "Jobs represent the next level down in your structure. Before you start creating Jobs, it's a good idea to jot down exactly what Jobs and Shifts you need to fill.") to create more. (Hint: cloning is faster!)

## Clone a Job

Once you've created one Job, you can clone it to create more. The clone feature makes it much easier (and faster) to create multiple Jobs for one event.

1. On the Volunteer Job detail page of the Job you want to clone, click ![Show more actions icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-volunteers_for_salesforce-264-0-0-production-enus/4cd568ef-27ff-40b6-b5ec-b1ba6baac2ae/resources-product/images/show_more_actions_icon.png), then select **Clone**.
    
    ![Clone button on the Volunteer Job](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-volunteers_for_salesforce-264-0-0-production-enus/4cd568ef-27ff-40b6-b5ec-b1ba6baac2ae/volunteers_for_salesforce/images/volunteer_job_clone.png)
2. Change the Volunteer Job name and description.
3. Click **Save**.
4. Repeat this process for each Job you need to create.

You can review the Jobs you created by looking at the Volunteer Jobs related list on the Campaign:

![Volunteer jobs listed on the campaign](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-volunteers_for_salesforce-264-0-0-production-enus/4cd568ef-27ff-40b6-b5ec-b1ba6baac2ae/volunteers_for_salesforce/images/campaign_volunteer_jobs.png)