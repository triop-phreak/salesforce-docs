---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3b7c02742e6e87fcd6f7a05eb206bd8b497fb5b6975733d79706b76730e017c6
title: What to Expect When Emails Migrate to Salesforce Activity
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/eac_understand_changes_from_sync_email_migration.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.eac_understand_changes_from_sync_email_migration.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 946c489af06e2fed30c99a4c680ccd0eac4c3645a0826334f910e66e34076e0f
description: The update to sync email as Salesforce activity changes how email data is structured. Understand these changes and inform your users.
products:
  - Sales Cloud
  - Cross Cloud
  - Service Cloud Voice
release: "264"
---
# What to Expect When Emails Migrate to Salesforce Activity

The update to sync email as Salesforce activity changes how email data is structured. Understand these changes and inform your users.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with Einstein Activity Capture Standard in Sales in <strong>Starter</strong>, <strong>Pro Suite</strong>, <strong>Professional</strong>, and <strong>Enterprise</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with <strong>Unlimited </strong>Edition, <strong>Einstein 1 Sales Edition</strong>, and <strong>Agentforce 1 Edition</strong></td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with Einstein for Sales, which is included in <strong>Einstein 1 Sales Edition</strong> and available for an extra cost in <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with Sales Engagement, which is included with Sales in <strong>Performance</strong> and <strong>Unlimited</strong> Editions, and available for an extra cost in <strong>Professional</strong> and <strong>Enterprise</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with Revenue Intelligence, which is available for an extra cost in <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/images/icon_note.png)

Note We’re reorganizing the Einstein Activity Capture documentation. We’re moving some information around, but we aren’t deleting anything.

## Email Data Is Matched Only to the Most Relevant Records

With sync email as Salesforce activity, emails get matched to one Account, Opportunity, and Contact or Lead record, based on the content of the email. This behavior is different from the previous behavior, where one email can be associated with multiple contacts. To get details and examples of how the matching logic works for each record type, see [Match Email Activity with Salesforce Records Using Flow](https://help.salesforce.com/s/articleView?id=sales.eac_email_activity_flow.htm&release=264.0.0&type=5 "Einstein Activity Capture tries to associate each address in the From, To, and CC on an email to user, contact, or lead records. The addresses and related activity are also matched with account and opportunity records. The default matching logic considers record ownership, recent activity, and other factors to connect new addresses and activity to your existing data.").

## Activity Sharing Rules Govern Email Sharing

With sync email as Salesforce activity, the email capture preferences replace the email sharing settings. Activity sharing settings control email data visibility when sync email as Salesforce activity is turned on. This change can make some emails visible to more users across your org. For greater privacy, use the header only option for email capture.

This table shows how the legacy sharing settings map to the email capture settings with Sync Email as Salesforce Activity.

 
| **Email Sharing Settings (Legacy)** | **Email Capture Preferences** |
| --- | --- |
| Share with Everyone | Full email (header, subject, and body) |
| Don't share | Header only (sender, recipients, date, and time; excludes subject and body) |
| User-controlled sharing | Shared emails migrate as full email. Emails that aren't shared migrate as header only. |

With sync email as activity, users can always override the default email capture setting in their personal settings. You can't turn off this setting.

## Header Only Emails Aren't Available to Agentforce Lead Nurturing

Agentforce Lead Nurturing can't access header only captured email. Einstein generative AI features require the entire email message. Before migrating, we recommend checking or updating the Activity Sharing for Einstein Activity Capture setting to Share with Everyone. Also, ask users to confirm that the activity sharing setting in their personal settings is Share with Everyone and ask them to manually share any individual email set to private.

## Changes to Data Structure, Storage, and Feature Availability

After the migration, you can report and operate on email data with platform tools. To learn about the new settings for capturing email and how email data is structured, see [Guidelines for Using Sync Email as Salesforce Activity](https://help.salesforce.com/s/articleView?id=sales.eac_email_activity.htm&release=264.0.0&type=5 "When Sync Email as Salesforce Activity is enabled, Einstein Activity Capture captures and stores email data as Salesforce records. It gets associated with a relevant user, contact, or lead record and a related account or opportunity. You can use the email data in reports, workflows, and triggers and access the data through APIs. There’s also more privacy options for email capture and customizable flows for matching your email to other records.").

Migrated email data is treated differently than newly captured email. Migrated emails don't consume storage, though [Task](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_task.htm), [EmailInsight](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_emailinsight.htm), and [EmailInsightAction](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_emailinsightaction.htm) records created during migration do count against your storage allocation.

Email insights are generated for the past 90 days of migrated email.

If Sales Engagement is enabled before the update, a maximum of 3 months of engagement data migrates regardless of how much email data migrates.

Custom automation, such as flows, validations, and triggers, don't run on migrated email data. They do, however, work on newly captured emails.

Activity 360 Reporting, Activity Metrics, and Activities Dashboard reporting tools are no longer available.

Activity data, including email data, can be connected to Data 360. Sales and activity sharing settings don't manage data visibility, sharing, and access in Data 360.

## Results When Salesforce Automigrates Your Org

If you don't complete the update before your automigration date, we do it for you. We migrate all historical email data based on the maximum retention allowed in your org. New email is captured as full email. The same changes to email matching, data sharing, and feature availability described here apply whether you migrated manually or were automigrated. After the migration completes, you can return to Einstein Activity Capture settings to customize your configuration.

The sharing consideration for migrating email still applies: if email activity sharing isn’t set to Share with Everyone before automigration or a user has marked an email as private, email body content won't be available to Agentforce Lead Nurturing.

## Whose Email Gets Migrated

Migration includes email from all users who have accepted the Einstein Activity Capture terms of service, regardless of their current status or usage. In addition to active users, this scope includes email from inactive users, those outside of a configuration at the time of migration, and users who access Einstein Activity Capture through Inbox or another integrated source. The same lookback period for migrating previous email applies to all users. You define this value during the update and migrate process. However, for orgs that automigrate, the lookback period is defined by the org’s maximum email retention value. By including all users and their email, the migration ensures your org’s historical data remains intact and available.

## Automatic Contact Creation Thresholds After Migration

If you set up Einstein Activity Capture before Spring ’26 and migrate to Sync Email as Salesforce Activity, the existing Automatic Contact Creation threshold value is applied to both the email and event threshold settings. If you set up Einstein Activity Capture in Spring ’26 or later, the default threshold for both is 3. You can update these values after migration from the Contact Creation Automation page in Setup.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/images/icon_note.png)

Note Sync Email as Salesforce Activity changes how email data is structured and how it interacts with other features and settings. For a thorough understanding of the changes, read [Considerations for Sync Email as Salesforce Activity](https://help.salesforce.com/s/articleView?id=sales.eac_email_activity_considerations.htm&release=264.0.0&type=5 "Keep these limits and considerations in mind when Sync Email as Salesforce Activity is enabled in Einstein Activity Capture and using Activities: Match Email to Records flow to match captured email data to existing records.").

#### See Also

- [Start the Update and Migrate to Sync Email as Salesforce Activity](https://help.salesforce.com/s/articleView?id=sales.eac_start_update_migrate_sync_email_as_activity.htm&release=264.0.0&type=5 "Before you begin, complete the recommended setting changes to make sure that all existing email migrates the way you want. Follow the prompts in Setup to start the process, which runs and completes automatically. You can’t stop the process or roll back to the previous version of Einstein Activity Capture. If you already have Sync Email as Salesforce Activity turned on, it’s not necessary to update or migrate.")
- [Guidelines for Using Sync Email as Salesforce Activity](https://help.salesforce.com/s/articleView?id=sales.eac_email_activity.htm&release=264.0.0&type=5 "When Sync Email as Salesforce Activity is enabled, Einstein Activity Capture captures and stores email data as Salesforce records. It gets associated with a relevant user, contact, or lead record and a related account or opportunity. You can use the email data in reports, workflows, and triggers and access the data through APIs. There’s also more privacy options for email capture and customizable flows for matching your email to other records.")