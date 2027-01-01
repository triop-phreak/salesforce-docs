---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2ce113aa750ed65d0699a4beac5f81a1db4b59ee4c9d477de7c669e53e240c27
title: Working with Lightning Sync Migration Tool
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/lightning_sync_move_how_work.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.lightning_sync_move_how_work.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: dde86eb4296a1d29a60aaf2704d75c0f405bff221f1c8fef8568f5e1ed1c13ce
description: The migration tool makes the move from Lightning Sync to Einstein Activity Capture easy for you and smooth for your sales teams. See what’s moved automatically, and what benefits your users can expect.
products:
  - Sales Cloud
  - Cross Cloud
  - Service Cloud Voice
release: "264"
---
# Working with Lightning Sync Migration Tool

The migration tool makes the move from Lightning Sync to Einstein Activity Capture easy for you and smooth for your sales teams. See what’s moved automatically, and what benefits your users can expect.

## How Does the Migration Tool Streamline the Change Management Process?

The Lightning Sync migration tool keeps you on task during your move to Einstein Activity Capture. The tool walks you through three major migration steps.

- Checks that you’re ready for the move.
- Prepares you to manage key product differences.
- Moves your connection settings and configurations from Lightning Sync to Einstein Activity Capture.

All you have to do is follow along, and later, obtain and assign the appropriate user permissions.

## Will the Move Interrupt My Sales Teams?

In most cases, admins don’t have to announce migration to users until admins are ready to roll out Einstein Activity Capture features. That’s because the tool lets users avoid the multi-day first-time sync delay they experienced during their original Lightning Sync rollout. And there’s no need to ask users to stop adding and updating contacts and events during the transition. Some users can notice a pause in contact and event sync while settings are moved, but no contact and event changes are lost during the transition. Users can continue working normally during the move, and the migration tool makes sure that updates and new items are synced when the move is complete.

After migration is complete, users can follow the same steps to manage their syncing contacts and events as they did with Lightning Sync. Later, we remind you about those steps and more options available to them as new Einstein Activity Capture users.

## What Settings Does the Migration Tool Move?

The migration tool automatically moves all of these settings over to Einstein Activity Capture.

- Your connection method: Service account or OAuth 2.0 connection is moved to Einstein Activity Capture. If you want to use the Einstein Activity Capture User-Level Authentication connection method, you can after the migration process is complete.
- The data types your users sync: contacts, events, or both.
- The users and profiles assigned to each sync configuration.
- Sync direction, sync filters, and other settings found in sync configurations, such as event series sync, private event sync, and so on. There’s one sync setting that we can’t move, but we prepare you with next steps for those users who are affected.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/images/icon_note.png)

Note To enable the Einstein Activity Capture User-Level Authentication connection method, complete the full migration process. After completing the migration, [turn off Lightning Sync](https://help.salesforce.com/s/articleView?id=sales.lightning_sync_move_turn_off_ls.htm&type=5&language=en_US), then [reset Einstein Activity Capture](https://help.salesforce.com/s/articleView?id=sales.aac_setup_reset.htm&type=5&language=en_US), and then enable Einstein Activity Capture.

## When Do My Users Get Einstein Activity Capture Features?

The migration tool is focused on the migration phase that seamlessly transitions your users’ Lightning Sync functionality to Einstein Activity Capture. To avoid introducing unexpected behavior for your users, the migration tool leaves additional Einstein Activity Capture features turned off. But don’t worry, you can turn on Einstein Activity Capture features when you’re ready.

To complete the migration process, you must obtain and assign Einstein Activity Capture permissions to each of your syncing users. This documentation helps you with that part. We also tell you where to find your Einstein Activity Capture settings, call out features that are new to you, and point you to set up instructions.

## Do I Need to Recruit Any Colleagues to Help Me Make the Move?

With the migration tool, Salesforce admins can move all Lightning Sync users to Einstein Activity Capture without any technical support from a Microsoft Exchange administrator.

After migration, admins can consider collaborating with a colleague in a sales operations role, or another sales leadership role, such as a sales manager. Sales leaders can help decide which additional Einstein Activity Capture features sales teams need and how best to configure those features.

#### See Also

- [Benefits of Migrating to Einstein Activity Capture](https://help.salesforce.com/s/articleView?id=sales.lightning_sync_move_why.htm&release=264.0.0&type=5 "Einstein Activity Capture is the long-term solution for syncing data between your Microsoft or Google account and Salesforce. In addition to contact and event syncing, Einstein Activity Capture offers email sync, more control over your data, and access to AI and agent powered features. Migrate now before Lightning Sync retires on January 28, 2028.")
- [Can My Company Make the Move Using the Lightning Sync Migration Tool?](https://help.salesforce.com/s/articleView?id=sales.lightning_sync_move_which_customers.htm&release=264.0.0&type=5 "Before you start the migration process, make sure that your company meets the requirements for using the migration tool. We also recommend that you familiarize yourself with the migration considerations, so that there are no surprises during your migration.")
- [Understand and Plan for Einstein Activity Capture User Permissions](https://help.salesforce.com/s/articleView?id=sales.lightning_sync_move_perms.htm&release=264.0.0&type=5 "To complete your migration to Einstein Activity Capture, your users must be assigned an Einstein Activity Capture user permission. Until you do, your users’ contacts and events continue syncing with Lightning Sync, and users don’t get access to Einstein Activity Capture features. See which licenses include the user permission, and what users get with the different types.")
- [Start Your Migration to Einstein Activity Capture](https://help.salesforce.com/s/articleView?id=sales.lightning_sync_move_kick_off.htm&release=264.0.0&type=5 "Find the Lightning Sync migration tool in Salesforce, and start the migration process. Don’t worry, before we start moving your stuff, the tool summarizes the major steps and runs a readiness check. Then you decide when you’re ready to start the move.")
- [Get Acquainted with Einstein Activity Capture](https://help.salesforce.com/s/articleView?id=sales.lightning_sync_move_tell.htm&release=264.0.0&type=5 "Now that you’re set up for Einstein Activity Capture, you and your users can get acquainted with the product. See how it works and how you can troubleshoot issues. If you added Einstein Activity Capture features or settings to your users’ migrated sync configurations, introduce those changes to users and some other settings that are new to them. You can also remind users how to manage which contacts and events sync.")
- [Connect to Einstein Activity Capture with User-Level Authentication](https://help.salesforce.com/s/articleView?id=sales.aac_setup_user_level_connection.htm&type=5&language=en_US)