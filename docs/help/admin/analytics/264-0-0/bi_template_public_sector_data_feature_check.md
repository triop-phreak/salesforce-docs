---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d1cbfa3017ccc767b66a5bc3cec9b99fe24c3d1c30e5011391358581b327e2f5
title: Public Sector Case Analytics Wizard Data and Feature Check
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/bi_template_public_sector_data_feature_check.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.bi_template_public_sector_data_feature_check.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4ab0248ccda5dd1df35619b10f80d8cce464d9a898eab0d201e2ab797d38ec2b
description: At the start of app creation, Public Sector Case Analytics scans your org. It checks to make sure you can create the app and looks for features and data to add to your app.
products:
  - CRM Analytics
  - Cross Cloud
release: "264"
---
# Public Sector Case Analytics Wizard Data and Feature Check

At the start of app creation, Public Sector Case Analytics scans your org. It checks to make sure you can create the app and looks for features and data to add to your app.

Public Sector Case Analytics checks your org for data and features when you open the configuration wizard. If it finds any issues you need to correct before creating the app, you see messages that tell you what to do. Position your cursor over the tooltip ![Analytics app tooltip icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_apps_tooltip.png) for more information.

Here are details about each phase of the check.

## Minimum Requirements

Your org must have at least one closed case and one closed task to enable app creation. If you see an error message, close a case and a task and try creating the app again

## Features to Add to Your App

The wizard checks to see if you track data about the following in your org:

- Customer satisfaction (CSAT)
- Knowledge
- Case history
- Queues
- Events
- Business hours
- Case record types
- Telephony
- Omni Channel
- Person Accounts

The tooltip ![Analytics app tooltip icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_apps_tooltip.png) tells you which are available in your org. Basic app creation automatically adds those features. Custom app creation lets you choose the ones to add.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/images/icon_note.png)

Note CSAT and knowledge data can only be added using custom app creation.

## Field-Level Security

The wizard checks if the Analytics Integration User has access to all fields needed to create the app using the basic create option. If the Integration User can’t access all fields, you see a warning and the tooltip lists the fields that lack access. Go to Salesforce Setup and provide access to those fields. See [Set Field Level Security to Enable Creation of an CRM Analytics Template](https://help.salesforce.com/s/articleView?id=analytics.bi_templates_field_level_security.htm&release=264.0.0&type=5 "Before creating an app from a template, you may have to give the Analytics Integration User access to all fields used in the app."). Until all fields are available, you can’t use the basic create option.

## Fiscal Calendar Setting

The wizard looks for your org’s fiscal year start date and uses it for Service Analytics. To choose a different fiscal start date, use the app’s Custom create option.

## Case History

The wizard checks to be sure that your org uses history tracking on the Cases object for case status and owner. If it doesn’t, follow the directions in the error message and try creating your app again.