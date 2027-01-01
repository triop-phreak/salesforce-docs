---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5f09406429cbf79e5aebbf11f85ee4c1b0cda8012842b894505b3e25378222d9
title: Considerations for Migrating to Einstein Activity Capture
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/lightning_sync_move_consider.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.lightning_sync_move_consider.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: afd2107f152df747e5af0505208de7352d1cdc85d138247bca9977be1a12f8c7
description: Review these considerations for using the Lightning Sync migration tool to move to Einstein Activity Capture.
products:
  - Sales Cloud
  - Cross Cloud
  - Service Cloud Voice
release: "264"
---
# Considerations for Migrating to Einstein Activity Capture

Review these considerations for using the Lightning Sync migration tool to move to Einstein Activity Capture.

## Migration Timeline

When you need to migrate depends on your org and configuration. Lightning Sync is scheduled to retire on January 28, 2028, though some customers are exempt from this timeline and won’t see the migration tool in their org.

## User Permissions Are Required Before Migration Is Complete

When users get access to Einstein Activity Capture depends on the order in which these steps are completed:

- The migration tool moves your Lightning Sync settings and configurations to Einstein Activity Capture.
- An Einstein Activity Capture user permission is assigned to each user.

This documentation recommends that you assign user permissions to users last, after the migration tool has moved your settings. At that point, you can see from your configurations who has the permission and who doesn’t. See [Assign Einstein Activity Capture User Permissions](https://help.salesforce.com/s/articleView?id=sales.lightning_sync_move_assign.htm&type=5&language=en_US).

You can complete your migration at your own pace. That is, you can move your settings and then pause while you prepare your user permissions or obtain licenses. Your users simply continue to sync using Lightning Sync until you complete both steps. While you can’t return to your configurations from your Lightning Sync settings in Setup, you can update configurations from Einstein Activity Capture’s pages.

There are a few cases in which you might want to consider a different order. See the next section.

## Considerations for Users With Performance and Unlimited Editions or a Sales Cloud Einstein, Inbox, Sales Engagement, or Revenue Intelligence License

An Einstein Activity Capture user permission is included with Performance and Unlimited editions and with Inbox, Sales Engagement, Revenue Intelligence, and Sales Cloud Einstein licenses. Unless you or another admin removed the permission from their user assignments, it’s likely that the permission is already assigned to users who have access to these features. Users who already have the permission begin syncing with Einstein Activity Capture as soon as the migration tool finishes moving their settings. Likewise, if you set up any Einstein Activity Capture features after your settings are moved, those features roll out to users with the Einstein Activity Capture permission as soon as you update and save their configurations.

If you think you have users assigned to permission sets from these editions or licenses, and it’s important to know precisely when Einstein Activity Capture rolls out to each user, consider reordering your migration. First, take inventory of users’ individual permissions, then decide which order you want to move settings and assign permissions. For example, you can roll out Einstein Activity Capture to users in different batches, based on who has the permission and who needs it. Or you can make sure that all users have the user permission before you move settings. The specifics are up to you.

For a reminder about which user permissions are needed for Einstein Activity Capture and to see resources for verifying what permissions and licenses your users have today, see [Understand and Plan for Einstein Activity Capture User Permissions](https://help.salesforce.com/s/articleView?id=sales.lightning_sync_move_perms.htm&type=5&language=en_US).

## Storage Differences

Lightning Sync stores your Microsoft contacts and event data in Salesforce only. Einstein Activity Capture stores your Microsoft contacts and event data in both Salesforce and the Salesforce Amazon Web Services (AWS) infrastructure. After you move your settings to Einstein Activity Capture, if you enable email features for Einstein Activity Capture, email data is stored in AWS only.

Customers in highly regulated industries may require additional information about how their business data is transferred and stored before they can proceed with Einstein Activity Capture. To ensure that it meets your requirements, review the [Einstein Activity Capture Security](https://help.salesforce.com/s/articleView?id=sales.activity_capture_security_overview.htm&release=264.0.0&type=5 "To protect your data and remain compliant, review the security features of Einstein Activity Capture. Security features include access and authentication, network access configuration, Exchange Web Services and Microsoft Graph API usage, data flow, storage, encryption, privacy, and retention policies.") section.

With contact and event sync, your users don’t notice the storage differences introduced by AWS. But if you enable Emails in Einstein Activity Capture, email data is stored in AWS only, and users notice behavior they haven’t observed before.

- It isn’t used to create Salesforce records.
- It isn’t available in standard reporting. However, to see your activity data aggregated, you can use the [Activities dashboard](https://help.salesforce.com/articleView?id=aac_review_activity_reports.htm&language=en_US) and [Activity Metrics fields](https://help.salesforce.com/articleView?id=aac_activity_metrics.htm&language=en_US).
- The [data retention](https://help.salesforce.com/articleView?id=aac_data_retention.htm&language=en_US) period determines how much email data is stored and for how long.

Your Lightning Sync settings at the time you kick off migration determine where data is stored. For example, if your Lightning Sync configurations are set to sync both contacts and events, both your contact and event data is stored on AWS and Salesforce.

A user’s contact and event data starts to be stored in AWS as well as Salesforce after both of these migration steps are completed:

- The tool has finished moving your settings to Einstein Activity Capture.
- You assign an Einstein Activity Capture user permission to the user.

After your migration, if you explicitly return to Einstein Activity Capture settings and turn on email-related features (and assign user permissions), your emails are stored in AWS too.

## Both Active and Inactive Configurations Are Moved

The migration tool moves all of your configurations to Einstein Activity Capture. Inactive configurations remain inactive unless you decide to activate them later.

## Other Considerations

External users that use Lightning Sync aren’t supported by Einstein Activity Capture.

There are a few other considerations for moving to Einstein Activity Capture, but the migration tool helps you manage those items when the time is right. And we cover specifics about them later on in this documentation.

If you’d like, you can also review [Einstein Activity Capture Considerations](https://help.salesforce.com/articleView?id=sales.aac_setup_things_to_know.htm&type=5&language=en_US).

#### See Also

- [Lightning Sync Migration Tool Requirements](https://help.salesforce.com/s/articleView?id=sales.lightning_sync_move_ma_requirements.htm&release=264.0.0&type=5 "To move from Lightning Sync to Einstein Activity Capture using the migration tool, you must meet these requirements. In some cases, if you don’t meet the requirements, you can’t see the migration tool in Setup.")
- [Start Your Migration to Einstein Activity Capture](https://help.salesforce.com/s/articleView?id=sales.lightning_sync_move_kick_off.htm&release=264.0.0&type=5 "Find the Lightning Sync migration tool in Salesforce, and start the migration process. Don’t worry, before we start moving your stuff, the tool summarizes the major steps and runs a readiness check. Then you decide when you’re ready to start the move.")
- [Understand and Plan for Einstein Activity Capture User Permissions](https://help.salesforce.com/s/articleView?id=sales.lightning_sync_move_perms.htm&release=264.0.0&type=5 "To complete your migration to Einstein Activity Capture, your users must be assigned an Einstein Activity Capture user permission. Until you do, your users’ contacts and events continue syncing with Lightning Sync, and users don’t get access to Einstein Activity Capture features. See which licenses include the user permission, and what users get with the different types.")
- [Working with Lightning Sync Migration Tool](https://help.salesforce.com/s/articleView?id=sales.lightning_sync_move_how_work.htm&release=264.0.0&type=5 "The migration tool makes the move from Lightning Sync to Einstein Activity Capture easy for you and smooth for your sales teams. See what’s moved automatically, and what benefits your users can expect.")
- [Benefits of Migrating to Einstein Activity Capture](https://help.salesforce.com/s/articleView?id=sales.lightning_sync_move_why.htm&release=264.0.0&type=5 "Einstein Activity Capture is the long-term solution for syncing data between your Microsoft or Google account and Salesforce. In addition to contact and event syncing, Einstein Activity Capture offers email sync, more control over your data, and access to AI and agent powered features. Migrate now before Lightning Sync retires on January 28, 2028.")