---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 329bf52b6f1a4d4d5b5cdcad26042e42993498bb1bb19e700e5ffa59b95c79fd
title: Create Data Assets from a Data Template
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/sdp_data_templates_getting_started.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.sdp_data_templates_getting_started.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 12fb35a52b9e22118b994ec41f874f195219b0fb07434b7e33bb7d172d1a6a14
description: Follow these general procedures when you create data assets from any data template. Before you use a template, see the help for the Data Template that you want to use for requirements and instructions specific to that template.
products:
  - Cross Cloud
release: "264"
---
# Create Data Assets from a Data Template

Follow these general procedures when you create data assets from any data template. Before you use a template, see the help for the Data Template that you want to use for requirements and instructions specific to that template.

1. From the App Launcher, open the Data Manager.
2. Select the **Data Template** tab. This view shows the template gallery for available data templates.
    
    ![The Data Template tab opens the template gallery to display available data templates.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-salesforce_data_pipelines-264-0-0-production-enus/36f5fa15-893a-4464-8e09-55da0c9a9249/resources-global/analytics/images/sdp_data_manager_data_template_gallery.png)
3. Select a data template and click **Next**. If the template that you selected includes a configuration wizard, it opens now. Answer the questions on each page of the wizard, setting up the workflow for importing and processing the data.
4. Name your data app, add a description for more information, and click **Create**.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-salesforce_data_pipelines-264-0-0-production-enus/36f5fa15-893a-4464-8e09-55da0c9a9249/images/icon_note.png)

Note The use of “data app” is a reference to the collection of data assets created by the template.

In the Data Manager, on the **Monitor** tab, view the jobs run for the data assets. On the **Recipes** tab, view and schedule the Data Prep recipes created by the template. Each data asset the template generates is appended with the app name that you specified in the template configuration wizard.

For users with access to Analytics Studio, data apps show up on the **Apps** tab. From here, users with manage access to the app can delete apps. App deletion removes all data assets created from the template and any customized assets that are associated with the app.