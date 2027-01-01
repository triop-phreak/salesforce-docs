---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 33e7b0dccd199ec4a3b758751c5d3e7490638b6a6da6a97b9eb921ab49832395
title: Update Einstein Activity Capture and Migrate Email Before the Automatic Update
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_sales_productivity_eac_automatic_email_migration_coming.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_sales_productivity_eac_automatic_email_migration_coming.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c34a0a235ccd75c8c5e1416d69dfb87ac10a28f4f478832d64038ceb6172511d
description: Update Einstein Activity Capture and migrate previously captured email to Salesforce activity data prior to the automigration. When you update and migrate your email, all new and previously captured emails are synced, stored, and available to platform tools and operations. If you don’t complete the process yourself, we automatically update Einstein Activity Capture and migrate your email.
products:
  - Cross Cloud
release: "262"
---
# Update Einstein Activity Capture and Migrate Email Before the Automatic Update

Update Einstein Activity Capture and migrate previously captured email to Salesforce activity data prior to the automigration. When you update and migrate your email, all new and previously captured emails are synced, stored, and available to platform tools and operations. If you don’t complete the process yourself, we automatically update Einstein Activity Capture and migrate your email.

**Where:** This change applies to Lightning Experience in Starter, Pro Suite, Professional, Enterprise, Unlimited, Einstein 1 Sales, and Agentforce 1 Sales editions. The feature is also available with the Einstein for Sales, Sales Engagement, and Revenue Intelligence add-ons.

**When:** The date for the automigration is unique to each org. Notifications will be sent on a rolling basis starting early June 2026. Check your Einstein Activity Capture settings for your timeline.

**How:** To migrate your email now, in Einstein Activity Capture settings, click **Update & Migrate**. Follow the prompts to select which data to capture for new email (the full email body or header information only) and to select how much previously captured email data to migrate.

![Update and migrate now to decide your settings. If you automigrate, your org gets the default settings.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-262-0-0-production-enus/e945111b-3e0a-4011-accc-d5949363bfcc/salesforce_release_notes/images/sales/eac_autoupdate_coming.png)

If you don’t act before your automigration date, we update Einstein Activity Capture and migrate your email data for you. We select the full email capture option for all new email. You can edit this setting in your configuration after the migration is complete. And, we migrate all previously captured email, based on the maximum retention period set in your org.

#### See Also

- [_Salesforce Help:_ Update Einstein Activity Capture and Migrate Email to Salesforce Activity Data](https://help.salesforce.com/s/articleView?id=sales.eac_migrate_to_sync_email_as_activity.htm&type=5&language=en_US)
- [_Salesforce Help:_ Considerations for Syncing Email as Salesforce Activity](https://help.salesforce.com/s/articleView?id=sales.eac_email_activity_considerations.htm&type=5&language=en_US)
- [_Knowledge Article:_ Activity 360 Reporting, Activity Metrics, Activities Dashboard Upcoming Retirement](https://help.salesforce.com/s/articleView?id=004633781&type=1&language=en_US)