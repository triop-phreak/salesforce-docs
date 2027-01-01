---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a935983c73a8e3495a90d8dbe6e38e0d9072de2a24c34412d9b74e38797c08ee
title: Schedule an Export Job for Electronic Journal Data
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_adv_config_export_electronic_journal.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_adv_config_export_electronic_journal.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 155265ad2814c1bd54c59e28d69f7ca682a987238bfe495496157df95038a05a
description: Schedule export jobs for Point of Sale Electronic Journal data to extract and analyze transaction records. Exporting data regularly helps you gain insights into sales trends, customer behavior, and operational performance. You can then use these insights to optimize your retail strategies and improve decision-making. Schedule these jobs to automate the process and ensure that you always have access to the latest data.
products:
  - Commerce
release: "264"
---
# Schedule an Export Job for Electronic Journal Data

Schedule export jobs for Point of Sale Electronic Journal data to extract and analyze transaction records. Exporting data regularly helps you gain insights into sales trends, customer behavior, and operational performance. You can then use these insights to optimize your retail strategies and improve decision-making. Schedule these jobs to automate the process and ensure that you always have access to the latest data.

For more information on Electronic Journals and their capabilities, refer to [View and Edit Electronic Journal Reports](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_reports_electronic_journal_overview.htm&release=264.0.0&type=5 "Customize filters for transaction research and record store transactions in Retail Cloud.").

Scheduling export jobs is similar to scheduling feeds. For the basics of creating scheduled jobs in the CMS refer to the article on [Schedule Feed Runs in Point of Sale CMS](https://help.salesforce.com/s/articleView?id=commerce.rt_adv_config_data_feeds_manage_schedule.htm&release=264.0.0&type=5 "Schedule your data feeds in Point of Sale so that you have the most up-to-date data. Select a runtime that meets your business needs. Get advice on creating the schedule. When no longer needed, delete a schedule.").

1. In CMS, go to **Feeds** | **Export Jobs** | **Electronic Journal**.
2. Click the plus (+) icon.
3. Select **Electronic Journal**.
4. Complete the required fields and save your changes. ![A screenshot showed the schedule settings for a electronic journal data export.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_adv_config_export_electronic_journal_settings.png)

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/images/icon_note.png)

Note There is no option to delete an export job, instead you can deactivate it by toggling the Active flag off.