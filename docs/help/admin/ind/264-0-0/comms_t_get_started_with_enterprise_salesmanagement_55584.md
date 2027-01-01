---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ca80fdae4763bfe68f57af9c6f9cd6e9448296ca6c463b0744d42d7b24d0346d
title: Get Started with Enterprise Sales Management (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_t_get_started_with_enterprise_salesmanagement_55584.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_t_get_started_with_enterprise_salesmanagement_55584.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cf8e5c078529c04adcfff87d3122feb00e51a53dbd0e64c5ce077bd042dd4098
description: Enterprise Sales Management components are readily available to you as static resources in your Salesforce org that has ​Salesforce Industries Communications, Media, and Energy Summer '23 or later installed.
products:
  - Communications
release: "264"
---
# Get Started with Enterprise Sales Management (Managed Package)

Enterprise Sales Management components are readily available to you as static resources in your Salesforce org that has ​Salesforce Industries Communications, Media, and Energy Summer '23 or later installed.

![Managed Package Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/communications/images/media_package_icon.png) _This feature is part of the Communications Cloud managed package._

## Deployment Summary

The components for Enterprise Sales Management come packaged in zip files stored in the static resources section of your Salesforce org.

However, these components aren't ready to use until you download the zip files, extract them, and then deploy the extracted components to the correct locations in your Salesforce org. You will use a desktop tool called IDX Workbench to perform the deployment.

After you've deployed the Enterprise Sales Management components, there are a number of follow up tasks to complete such as assigning permissions. running maintenance jobs, activating Omnistudio components, and other tasks.

For best results, you need the appropriate team in charge of this process. Assign the deployment tasks to system administrators, developers, or Salesforce consulting partners who are comfortable with:

- Connecting a desktop application to Salesforce (IDX Workbench in this case).
- Migrating Salesforce components with IDX Workbench.
- Troubleshooting component deployment errors.
- Communications, Media, and Energy & Utilities managed package administration.
- OmniStudio administration.
- Experience Cloud administration and digital experiences builder.

Complete deployment often requires additional set up and testing before you're ready to launch your telcom sales program. Salesforce recommends that you plan ample time for testing, iteration, and troubleshooting before your go-live.

To get started with Enterprise Sales Management, follow these instructions:

- **[Configure Your Google Maps API Key for Enterprise Sales Management (Managed Package)](https://help.salesforce.com/s/articleView?id=ind.comms_create_and_add_your_google_maps_api_key.htm&release=264.0.0&type=5)**  
    Enterprise Sales Management uses Google Maps APIs to find locations on a map. To enable this functionality, you must generate the required Google Maps API key in Google Maps Platform. Then, add your Google Maps API key in your org. This API key is used to validate Google Maps API calls.
- **[Guidelines for Enterprise Sales Management Permissions (Managed Package)](https://help.salesforce.com/s/articleView?id=ind.comms_guidelines_for_enterprise_sales_management_permissions.htm&release=264.0.0&type=5)**  
    Review the tips and guidelines for Enterprise Sales Management permissions.
- **[Download and Deploy Enterprise Sales Management Datapacks (Managed Package)](https://help.salesforce.com/s/articleView?id=ind.comms_download_and_migrate_enterprise_sales_management_datapacks_to_a_summer_23_org.htm&release=264.0.0&type=5)**  
    Enterprise Sales Management components are available to you as static resources in your Salesforce org and in the Communications Cloud GitHub repo. To use these components, download and then deploy them into your org.
- **[Run Maintenance Jobs for Enterprise Sales Management (Managed Package)](https://help.salesforce.com/s/articleView?id=ind.comms_run_maintenance_jobs.htm&release=264.0.0&type=5)**  
    After you make all the required updates to various configurations, run these maintenance jobs to ensure that your configurations are implemented.
- **[Configure the Enterprise Self-Service Portal (Managed Package)](https://help.salesforce.com/s/articleView?id=ind.comms_configure_the_enterprise_self-service_portal_.htm&release=264.0.0&type=5)**  
    Set up the Enterprise Self-Service (ESS) portal based on your business requirements.
- **[Set Up Rules or Pricing for Locations in Enterprise Sales Management (Managed Package)](https://help.salesforce.com/s/articleView?id=ind.comms_t_set_pricing_for_locations_58428.htm&release=264.0.0&type=5)**  
    Enterprise Sales Management allows you to configure the pricing based on the location of a site. This feature allows you accurately price locations based on country, state, or any other location-specific field.
- **[Get Started with Enterprise Sales App (Managed Package)](https://help.salesforce.com/s/articleView?id=ind.comms_esm_get_started_enterprise_sales_app.htm&release=264.0.0&type=5)**  
    Manage Enterprise quotes more efficiently using the Enterprise Sales App.