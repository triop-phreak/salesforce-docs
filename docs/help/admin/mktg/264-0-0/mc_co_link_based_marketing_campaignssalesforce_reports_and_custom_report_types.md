---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4a3ad95cd062e8c92890fde7f55213deb990c27757ccaa4f7bf2d2203b3cf84a
title: Link-Based Campaign from Custom Report
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_co_link_based_marketing_campaignssalesforce_reports_and_custom_report_types.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_co_link_based_marketing_campaignssalesforce_reports_and_custom_report_types.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 294185bfd72ea282bd9a2c197ea3d84f305976b856bba1cde306d283d406c60c
description: This Marketing Cloud Connect for Marketing Cloud Engagement tutorial shows how to create a custom report in Sales or Service Cloud. Use the report to identify contacts who clicked a link in an Engagement email send.
products:
  - Marketing
  - Cross Cloud
release: "264"
---
# Link-Based Campaign from Custom Report

This Marketing Cloud Connect for Marketing Cloud Engagement tutorial shows how to create a custom report in Sales or Service Cloud. Use the report to identify contacts who clicked a link in an Engagement email send.

In this example, Northern Trail Outfitters (NTO) manages contacts in Sales Cloud and creates and sends emails in Engagement. An NTO marketer sends an email with three links for spring, fall, and winter apparel. The marketer creates a report to identify contacts who have clicked the fall apparel link to use as a list for sending a follow-up email.

## Create Custom Report Type

1. In Sales or Service Cloud, click **Setup**.
2. Click **Create**.
3. Click **Report Types**.
4. Click **New Custom Report Type**.
5. Select **Contacts** for Primary Object.
6. Enter **Contacts with Links Clicked** for Report Type Label.
7. Enter a description.
8. To store the report type, select **Accounts & Contacts** category.
9. Select **Deployed** for Deployment Status.
10. Click **Next**.
11. Select **Click to relate another object**.
12. Select **Individual Email Results** for Object.
13. Select **Each "A" record must have at least one related "B" record**.
14. Select **Click to relate another object**.
15. Select **Individual Link Level Details** for Object.
16. Select **"B" records may or may not have related "C" records**.
17. Save the new report type.

![Define report records set](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_cross-cloud_products-264-0-0-production-enus/8852ecc0-e5f9-4fee-a250-7927a854163e/mc_cross-cloud_products/images/mc_co_tutorial_link-based_reporttype.jpg)

## Create Report

1. In Sales or Service Cloud, navigate to **Reports**.
2. Click **New Report**.
3. To select the newly created report type, enter **Contacts with Links Clicked**.
4. Click **Create**.
5. Select which contacts to **Show**.
6. Select **Created Date** for Date Field.
7. Specify a date range.
8. Add a filter as **Link Name contains Fall**.
9. Drag the **Contact ID** and **Date Opened** fields into the report table.
10. Save the new report.

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_cross-cloud_products-264-0-0-production-enus/8852ecc0-e5f9-4fee-a250-7927a854163e/images/icon_tip.png)

Tip Reporting across multiple emails can result in duplicate contacts. To prevent duplicates, select Dedupe Subscribers on the email send screen, or filter the report results by email address and manually eliminate duplicates.