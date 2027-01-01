---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a4c32e649338d38c9c764ad423445733dc6274204d4a6b4524c606437bd39c6b
title: Create the KPI Summary Lightning Page
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/media_asm_create_the_kpi_summary_lightning_page.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.media_asm_create_the_kpi_summary_lightning_page.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 754a5f487ed56b4bfefa2483e85245f92de1dc334417b2fc5863c7617246a442
description: Before you can migrate FlexiPages, create the KPI Summary Lightning Page in your org.
products:
  - Media
release: "264"
---
# Create the KPI Summary Lightning Page

Before you can migrate FlexiPages, create the KPI Summary Lightning Page in your org.

![Managed Package Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/media_entertainment/images/media_package_icon.png) _This is an Advertising Sales Management on Managed Package feature. For Advertising Sales Management on Salesforce Platform, see [Advertising Sales Management on Salesforce Platform](https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management.htm&release=264.0.0&type=5 "Advertising Sales Management, built on the Salesforce Platform, let's publishing companies maximize their advertisement sales revenue by unifying their ad sales operations. Media planners and sales reps can easily plan, execute, and measure their media campaigns with prebuilt capabilities that are tailored to drive operational efficiencies and accelerate sales cycles.")._

1. Click **Settings** and then click **Setup**.
2. Search for and click **Lightning App Builder** and click **New**.
3. Select **App Page**, and click through the wizard until you reach the page where you select the layout. Select **One Region**, and click **Done**.
4. In the right pane, set the label to KPI Summary App, and the API Name to KPI\_Summary\_App.
    
    If you're using a different label and API Name, then complete the following steps.
    
    1. Open and deactivate the sfiAdsTvGrid FlexCard.
    2. In the Properties panel for sfiAdsLinearPaginationHandler, update the kpiSummaryAppBaseUrl attribute to include the new API name instead of KPI\_Summary\_App.
    3. Prefix the org namespace with the app name.
    4. Activate the FlexCard.
5. Add the sfiAdsTVKPISummary component to the Lightning Page and save your changes.
6. Activate the Lightning Page.