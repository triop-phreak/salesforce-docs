---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 80eb5c5b3492b5cd844f9129c81efc7a59bd6c545d352c979c4adc5bc69265cf
title: Update and Migrate to Sync Email as Salesforce Activity
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/eac_migrate_to_sync_email_as_activity.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.eac_migrate_to_sync_email_as_activity.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2c737fbb74cf1a91caf4d48538fd6943695ec5b80c203fec48eff513af3f5efb
description: If you set up Einstein Activity Capture before Summer '25, update to turn on Sync Email as Salesforce Activity and migrate previously captured email to activity data. If you don't update before the date given in your Einstein Activity Capture Settings, we migrate your data and select your settings for you.
products:
  - Sales Cloud
  - Cross Cloud
  - Service Cloud Voice
release: "264"
---
# Update and Migrate to Sync Email as Salesforce Activity

If you set up Einstein Activity Capture before Summer '25, update to turn on Sync Email as Salesforce Activity and migrate previously captured email to activity data. If you don't update before the date given in your Einstein Activity Capture Settings, we migrate your data and select your settings for you.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with Einstein Activity Capture Standard in Sales in <strong>Starter</strong>, <strong>Pro Suite</strong>, <strong>Professional</strong>, and <strong>Enterprise</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with <strong>Unlimited </strong>Edition, <strong>Einstein 1 Sales Edition</strong>, and <strong>Agentforce 1 Edition</strong></td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with Einstein for Sales, which is included in <strong>Einstein 1 Sales Edition</strong> and available for an extra cost in <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with Sales Engagement, which is included with Sales in <strong>Performance</strong> and <strong>Unlimited</strong> Editions, and available for an extra cost in <strong>Professional</strong> and <strong>Enterprise</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with Revenue Intelligence, which is available for an extra cost in <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/images/icon_important.png)

Important The date for the automigration to is unique to each org. Notifications will be sent on a rolling basis starting early June 2026. Check your Einstein Activity Capture settings for your timeline.

With Sync Email as Salesforce Activity, Einstein Activity Capture saves all captured email data as activity data. This data is available to platform tools and operations, including agents and AI powered-features, standard reports, workflow automation, and APIs. Customize how emails are matched to contacts, leads, accounts, and opportunities. Control what gets captured: the entire email or just the header. And manage email sharing and all other activity sharing from one setting.

Before you start the process, review [Guidelines for Sync Email as Salesforce Activity](https://help.salesforce.com/s/articleView?id=sales.eac_email_activity.htm&release=264.0.0&type=5 "When Sync Email as Salesforce Activity is enabled, Einstein Activity Capture captures and stores email data as Salesforce records. It gets associated with a relevant user, contact, or lead record and a related account or opportunity. You can use the email data in reports, workflows, and triggers and access the data through APIs. There’s also more privacy options for email capture and customizable flows for matching your email to other records.") and [Considerations for Sync Email as Salesforce Activity](https://help.salesforce.com/s/articleView?id=sales.eac_email_activity_considerations.htm&release=264.0.0&type=5 "Keep these limits and considerations in mind when Sync Email as Salesforce Activity is enabled in Einstein Activity Capture and using Activities: Match Email to Records flow to match captured email data to existing records.").

If you don't complete the update before your automigration date, Salesforce migrates your org automatically using full email capture and your maximum email retention history. After the migration completes, you can return to Einstein Activity Capture Settings to customize your configuration.

- **[Start the Update and Migrate to Sync Email as Salesforce Activity](https://help.salesforce.com/s/articleView?id=sales.eac_start_update_migrate_sync_email_as_activity.htm&release=264.0.0&type=5)**  
    Before you begin, complete the recommended setting changes to make sure that all existing email migrates the way you want. Follow the prompts in Setup to start the process, which runs and completes automatically. You can’t stop the process or roll back to the previous version of Einstein Activity Capture. If you already have Sync Email as Salesforce Activity turned on, it’s not necessary to update or migrate.
- **[What to Expect When Emails Migrate to Salesforce Activity](https://help.salesforce.com/s/articleView?id=sales.eac_understand_changes_from_sync_email_migration.htm&release=264.0.0&type=5)**  
    The update to sync email as Salesforce activity changes how email data is structured. Understand these changes and inform your users.