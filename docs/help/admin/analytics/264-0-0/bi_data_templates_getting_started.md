---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2d0369d93aac435a60c7ef501968910083da6713211553253f750df00dd7ff42
title: Create Data Assets from a Data Template
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/bi_data_templates_getting_started.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.bi_data_templates_getting_started.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: eddd57527444bae86c86dd1ad40243b4ddd2def72829ad2fd15bc09788e6516f
description: Follow these general procedures when you create data assets from any data template. Before you use a template, see the help for the Data Template that you want to use for requirements and instructions specific to that template.
products:
  - CRM Analytics
  - Cross Cloud
release: "264"
---
# Create Data Assets from a Data Template

Follow these general procedures when you create data assets from any data template. Before you use a template, see the help for the Data Template that you want to use for requirements and instructions specific to that template.

Create the Data Assets

1. From the App Launcher, open the Data Manager.
2. Select the **Data Template** tab. This view shows the template gallery for available data templates.
    
    ![The Data Template tab opens the template gallery to display available data templates.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/resources-global/analytics/images/sdp_data_manager_data_template_gallery.png)
3. Select a data template and click **Next**. If the template that you selected includes a configuration wizard, it opens now. Answer the questions on each page of the wizard, setting up the workflow for importing and processing the data.
4. Name your data app, add a description for more information, and click **Create**.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/images/icon_note.png)

Note The use of “data app” is a reference to the collection of data assets created by the template.

View the Data Assets

In the Data Manager, on the **Monitor** tab, view the jobs run for the data assets. On the **Recipes** tab, view and schedule the Data Prep recipes created by the template. Each data asset the template generates is appended with the app name that you specified in the template configuration wizard.

For users with access to Analytics Studio, data apps show up on the **Apps** tab. From here, users with manage access to the app can delete apps. App deletion removes all data assets created from the template and any customized assets that are associated with the app.