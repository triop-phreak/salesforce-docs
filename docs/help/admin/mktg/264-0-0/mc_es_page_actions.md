---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 548f699f23c585e440f9bfcaee8939e4e88fd808a2e3029b5468ff1e1926f8c1
title: Page Actions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_es_page_actions.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_es_page_actions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9c3a85d6714c19a192eaa3bbd36285b2b5efb9934f7a0e4232d3be3873efb603
description: Page actions are UI extensions that allow you create toolbar buttons in the application in Email Studio. Clicking the buttons moves data from one grid listing to an external page or a landing page, using AMPscript or your preferred programming language. You can also use AMPscript to customize page actions. The code that you create in your grid listings is used to move data to your target page.
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# Page Actions

Page actions are UI extensions that allow you create toolbar buttons in the application in Email Studio. Clicking the buttons moves data from one grid listing to an external page or a landing page, using AMPscript or your preferred programming language. You can also use AMPscript to customize page actions. The code that you create in your grid listings is used to move data to your target page.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_marketing_cloud_overview-264-0-0-production-enus/1e186ccb-0f5e-4734-95f2-d3581857a2d5/images/icon_note.png)

Note Enterprise 2.0 admins create page actions.

## Grid Listings

Page actions capture data from grid listings that you have created. You can export data from the following grid listings:

- Business Units
- Data Extensions
- Data Filters
- Delivery Profiles
- Filter
- Imports
- Microsite Definitions
- My Contents
- My Data Relationships
- My Emails
- My Microsite Layouts
- My Microsites
- My Templates
- Publication List
- Roles
- Send Classifications
- Sender Profiles
- Suppression List
- Tabs
- User-Initiated Emails
- Users

## Page Variables

Within a grid listing, you can select one or more page variables. For example, in Microsites, choose from PublishedPages, Name, TotalPages, ID, CreatedDate, and Modified.

## Target Pages

Page actions point to target pages, which are either external URLs or landing pages that you create.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_marketing_cloud_overview-264-0-0-production-enus/1e186ccb-0f5e-4734-95f2-d3581857a2d5/images/icon_note.png)

Note To create a page action that does not use code, use the created tab, for example, to point to an external site that you visit often. In this case, you are not moving data; instead, you are using the application as a platform to launch another site.