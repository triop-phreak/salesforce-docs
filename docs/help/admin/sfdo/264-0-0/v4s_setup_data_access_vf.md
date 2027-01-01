---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f282688a73bea81b0901eadd41206a2da5a08f2e07011d386443e960d2a73c0b
title: Configure Data Access for Visualforce Pages
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/v4s_setup_data_access_vf.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.v4s_setup_data_access_vf.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 50bf08569f35304e371ea1ca828c36eaae1714091c93e0fa3326ed8e3e018d9f
description: Volunteers for Salesforce is built on Visualforce, which is a way to create custom user interfaces for Salesforce objects and data. Configure access to Visualforce pages for your volunteers user profile.
products:
  - Nonprofit
release: "264"
---
# Configure Data Access for Visualforce Pages

Volunteers for Salesforce is built on Visualforce, which is a way to create custom user interfaces for Salesforce objects and data. Configure access to Visualforce pages for your volunteers user profile.

1. If you wandered away from your site to check on your Sharing Settings, go back to Sites from Setup.
2. Click the site label for your site.
    
    ![Site Label as a link](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-volunteers_for_salesforce-264-0-0-production-enus/4cd568ef-27ff-40b6-b5ec-b1ba6baac2ae/volunteers_for_salesforce/images/site_label_link.png)
3. On the Site Detail page, click **Public Access Settings**.
    
    ![Public Access Settings button on the Site Detail page](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-volunteers_for_salesforce-264-0-0-production-enus/4cd568ef-27ff-40b6-b5ec-b1ba6baac2ae/volunteers_for_salesforce/images/site_public_access_settings_button.png)
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-volunteers_for_salesforce-264-0-0-production-enus/4cd568ef-27ff-40b6-b5ec-b1ba6baac2ae/images/icon_note.png)
    
    Note The following steps assume you're using the Enhanced Profile User Interface. If you're using the Original Profile Interface, the path to these settings and the actions you take are slightly different.
4. Click **Visualforce Page Access**, then click **Edit**.
5. Add these pages to the Enabled Visualforce Page Access section. Ctrl + click to select more than one page at a time.
    - GW\_Volunteers.JobCalendar
    - GW\_Volunteers.VolunteersJobListing
    - GW\_Volunteers.VolunteersJobListingFS
    - GW\_Volunteers.VolunteersReportHours
    - GW\_Volunteers.VolunteersSignup
    - GW\_Volunteers.VolunteersSignupFS
6. If you intend to set up the Volunteers Personal Site feature, also add these pages.
    - GW\_Volunteers.PersonalSiteContactInfo
    - GW\_Volunteers.PersonalSiteContactLookup
    - GW\_Volunteers.PersonalSiteJobCalendar
    - GW\_Volunteers.PersonalSiteJobListing
    - GW\_Volunteers.PersonalSiteReportHours
    - GW\_Volunteers.PersonalSiteTemplate
7. **Save** your changes.