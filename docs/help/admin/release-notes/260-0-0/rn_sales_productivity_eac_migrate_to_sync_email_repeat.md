---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: abfc780ecfb0ec6385b5d10e6dd384715eaf08fefceb6489e7426acb21477da7
title: Make Captured Emails Available as Activity Data by Updating Einstein Activity Capture
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/260-0-0/rn_sales_productivity_eac_migrate_to_sync_email_repeat.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_sales_productivity_eac_migrate_to_sync_email_repeat.htm&release=260&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 59ada49db94c82e5669fc244cd6de71375402139f964e27db994e58be2ceee65
description: Use an option in Setup to update Einstein Activity Capture and migrate previously captured email to Salesforce activity data. With this update and migration, all new email data and previously captured email data are synced, stored, and available as activity data. This update and migration makes email data available to platform tools and operations. After you start the update and migration process, it runs and is completed automatically.
products:
  - Cross Cloud Packages Solutions
release: "260"
---
# Make Captured Emails Available as Activity Data by Updating Einstein Activity Capture

Use an option in Setup to update Einstein Activity Capture and migrate previously captured email to Salesforce activity data. With this update and migration, all new email data and previously captured email data are synced, stored, and available as activity data. This update and migration makes email data available to platform tools and operations. After you start the update and migration process, it runs and is completed automatically.

**Where:** This feature is available in Lightning Experience in Starter, Professional, Enterprise, Unlimited, Einstein 1 Sales, and Agentforce 1 Sales editions. It’s also available with the Einstein for Sales, Sales Engagement, and Revenue Intelligence add-ons.

**When:** This tool rolls out as a staggered release beginning late December 2025 in sandboxes and early 2026 in production.

**Who:** This is available if Einstein Activity Capture is set up without Sync Email as Salesforce Activity. If you’ve set up Sync Email as Salesforce Activity, you don’t need to update or migrate.

**Why:** Updating Einstein Activity Capture turns on Sync Email as Salesforce Activity for all newly captured email and migrates previously captured email to activity data. Email synced as activity data is stored in EmailMessage and Task object records, making it available to platform reports, automation, and APIs. It also offers more granular privacy and sharing settings for captured email data. Previously, captured email data wasn’t stored in standard objects or available to platform tools and required unique reports to access and analyze the data. Sync Email as Salesforce Activity was introduced as a default setting for Einstein Activity Capture in Summer ’25.

![Einstein Activity Capture setting where you start the update and migrate process.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-salesforce_release_notes-260-0-0-production-enus/ba62a63b-6cd1-440e-8d24-e867afab0363/salesforce_release_notes/images/sales/rn_eac_migrate_sync_email_as_activity.png)

#### See Also

- [_Salesforce Help:_ Start the Update and Migrate to Sync Email as Salesforce Activity](https://help.salesforce.com/s/articleView?id=sales.eac_start_update_migrate_sync_email_as_activity.htm&language=en_US)
- [_Salesforce Help:_ Considerations for Sync Email as Salesforce Activity](https://help.salesforce.com/s/articleView?id=sales.eac_email_activity_considerations.htm&language=en_US)