---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 651a69e6b442fcdd838812e8655921a26f8bd1e7d96d23311db151e1c85e509a
title: Start the Update and Migrate to Sync Email as Salesforce Activity
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/eac_start_update_migrate_sync_email_as_activity.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.eac_start_update_migrate_sync_email_as_activity.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c09f914774b4968d52db43fde83bc843a904e7a1dc41f325c37dafae040a8980
description: Before you begin, complete the recommended setting changes to make sure that all existing email migrates the way you want. Follow the prompts in Setup to start the process, which runs and completes automatically. You can’t stop the process or roll back to the previous version of Einstein Activity Capture. If you already have Sync Email as Salesforce Activity turned on, it’s not necessary to update or migrate.
products:
  - Sales Cloud
  - Cross Cloud
  - Service Cloud Voice
release: "264"
---
# Start the Update and Migrate to Sync Email as Salesforce Activity

Before you begin, complete the recommended setting changes to make sure that all existing email migrates the way you want. Follow the prompts in Setup to start the process, which runs and completes automatically. You can’t stop the process or roll back to the previous version of Einstein Activity Capture. If you already have Sync Email as Salesforce Activity turned on, it’s not necessary to update or migrate.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with Einstein Activity Capture Standard in Sales in <strong>Starter</strong>, <strong>Pro Suite</strong>, <strong>Professional</strong>, and <strong>Enterprise</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with <strong>Unlimited </strong>Edition, <strong>Einstein 1 Sales Edition</strong>, and <strong>Agentforce 1 Edition</strong></td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with Einstein for Sales, which is included in <strong>Einstein 1 Sales Edition</strong> and available for an extra cost in <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with Sales Engagement, which is included with Sales in <strong>Performance</strong> and <strong>Unlimited</strong> Editions, and available for an extra cost in <strong>Professional</strong> and <strong>Enterprise</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with Revenue Intelligence, which is available for an extra cost in <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d129068e134">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d129068e134 ">To view the Einstein Activity Capture setup pages:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d129068e134 ">
              <p>View Setup and Configurations and Manage Lightning Sync </p>
              <p>and</p>
              <p style="margin-bottom:0;">Customize
                Application or Modify All Data</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d129068e134 ">To create or edit an Einstein Activity Capture configuration:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d129068e134 ">View Setup and Configurations, Customize Application and Modify All Data</td>

          </tr>
        </tbody>
      </table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/images/icon_important.png)

Important Starting in June 2026, Salesforce is automigrating orgs on a rolling basis. Your org has a unique automigration date. To control your capture type and how much history migrates, complete this process before your date. Check your Einstein Activity Capture settings for your timeline.

Agentforce Lead Nurturing and Einstein generative AI require access to email body content. Private or unshared emails migrate as header only email and aren't available to Agentforce. Unmigrated email bodies can't be retrieved later. You can't override a user's activity sharing settings. To make sure generative AI features work with captured email, complete these steps before migration.

- Turn on [Share with Everyone as the Default Activity Setting](https://help.salesforce.com/s/articleView?id=sales.aac_set_default_activity_sharing.htm&type=5&language=en_US).
- Tell users to turn on [Share with Everyone in their personal settings](https://help.salesforce.com/s/articleView?id=sales.aac_share_with_everyone.htm&type=5&language=en_US).

In the updated version of Einstein Activity Capture, users can’t capture emails and events unless they’re included in a configuration. To give all users access to Einstein Activity Capture after the update, [add users to a configuration](https://help.salesforce.com/s/articleView?id=sales.aac_setup_create_configuration.htm&release=264.0.0&type=5 "Configurations determine which data gets captured and how it flows between Salesforce and your connected account. You create one configuration during the initial setup and you can add more to customize data capture and sync behavior for specific users or profiles. By default, Einstein Activity Capture syncs events and contacts bi-directionally, though you can edit these settings at any time."), if necessary. In the configuration settings, decide how much event data to include for these users (up to the past 180 days). After you add users to a configuration, [reconnect their accounts](https://help.salesforce.com/s/articleView?id=sales.aac_connect_additional_accounts.htm&release=264.0.0&type=5 "Depending on how your Salesforce admin configures Einstein Activity Capture, it’s possible that you’re responsible for connecting or reconnecting your Microsoft or Gmail account to Salesforce. If you use Lightning Email and have access to Inbox features, connect an account to Salesforce.") to continue using Einstein Activity Capture.

Starting in April 2026, if you have users outside of a configuration, we automatically create a configuration and add those users to it. The timeline for this automatic change is unique to each org. Check your Einstein Activity Capture settings to see if this applies to your org and for a specific date for the change.

1. From Setup, in the Quick Find box, enter and select **Einstein Activity Capture**.
2. From Settings, click **Update & Migrate**.
    
    ![To find the update & migrate tool, go to Einstein Activity Capture from Setup.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/sales_productivity/images/aac/eac_migrate_sync_email_as_activity_update.png)
3. Read the benefits of the update and email data migration to activity data.
4. If you haven't before, consent to turn on enhanced email. Consent to turn off the features that aren't available with Sync Email as Salesforce Activity.
5. Set the number of months' worth of previously captured email data to migrate. Your data retention period determines the maximum value. For a faster migration, choose 24 months or less.
6. Select the capture type for new email: the entire email (header, subject, and body) or just the email header (sender, recipients, date, and time). You can't select header only capture if Agentforce Lead Nurturing is enabled. These features aren't compatible.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/images/icon_note.png)
    
    Note If Salesforce automigrates your org, it uses full email capture.
7. Click **Start**.
8. Monitor the process. To find out when the process finishes, look for an email and an in-app notification.

Depending on the quantity of email data you want to migrate, the process can take up to several days.

When you start the update and migration process, new email is captured and synced as activity data and populates the activity timeline. You don't miss or lose any email data while the process runs. Users can continue to use their email without disruption, but replies to historical emails don't appear in the threaded view until the process completes.

During the process, you can't change email capture preferences from Setup. Users can't change their email preferences from personal settings. Only users who own an email record can reply to the message from a Salesforce email composer during migration. Duplicate emails can appear on the activity timeline but automatically resolve into a single thread when migration is complete.

We recommended waiting until the migration finishes before creating users. If you can’t wait until the migration completes, wait at least two hours after the process starts. Waiting makes sure that new user email syncs correctly. All users, including new users, see the duplicate email warning during migration.

![The duplicate email warning message appears on the activity timeline for new users during migration.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/sales_productivity/images/aac/eac_new_user_timeline_during_migration.png)

#### See Also

- [What to Expect When Emails Migrate to Salesforce Activity](https://help.salesforce.com/s/articleView?id=sales.eac_understand_changes_from_sync_email_migration.htm&release=264.0.0&type=5 "The update to sync email as Salesforce activity changes how email data is structured. Understand these changes and inform your users.")
- [Guidelines for Using Sync Email as Salesforce Activity](https://help.salesforce.com/s/articleView?id=sales.eac_email_activity.htm&release=264.0.0&type=5 "When Sync Email as Salesforce Activity is enabled, Einstein Activity Capture captures and stores email data as Salesforce records. It gets associated with a relevant user, contact, or lead record and a related account or opportunity. You can use the email data in reports, workflows, and triggers and access the data through APIs. There’s also more privacy options for email capture and customizable flows for matching your email to other records.")