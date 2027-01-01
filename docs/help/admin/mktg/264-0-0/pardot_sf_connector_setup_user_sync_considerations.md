---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 46aca898c88cb4a58be3442fecb1d7b66b1924f9221e0cdf174faf87d8e67304
title: User Sync Basics
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/pardot_sf_connector_setup_user_sync_considerations.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.pardot_sf_connector_setup_user_sync_considerations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ff8a53bd41084bc3b314b94bcd51aaa0dd4c85e14b325d6ecddd065b25a876cc
description: User Sync moves Account Engagement user access settings to Marketing Setup in Salesforce. Synced user records in Account Engagement are read-only and inherit information from Salesforce.
products:
  - Marketing
  - Marketing Cloud Account Engagement
release: "264"
---
# User Sync Basics

User Sync moves Account Engagement user access settings to Marketing Setup in Salesforce. Synced user records in Account Engagement are read-only and inherit information from Salesforce.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-pardot-264-0-0-production-enus/864e67ce-192a-4d97-89ab-8d51fa12721d/images/icon_note.png)

Note Pardot is now known as Marketing Cloud Account Engagement. We wish we could snap our fingers to update the name everywhere, but you can expect to see the previous name in a few places until we replace it, including in the app itself.

## Process Overview

If you use the legacy version of User Sync, make sure you also review [Considerations for Moving to the Latest Version of User Sync](https://help.salesforce.com/s/articleView?id=mktg.pardot_sf_connector_setup_user_sync_legacy_considerations.htm&type=5&language=en_US). If you're not sure what your User Sync status is, see [Find the Right User Sync Documentation](https://help.salesforce.com/s/articleView?id=mktg.pardot_user_sync_status.htm&type=5&language=en_US).

To take advantage of Salesforce User Sync, first assign Salesforce users to Account Engagement and then transfer user management to Salesforce. This process requires a Salesforce admin and an Account Engagement admin. Depending on the structure of your business, it’s possible you need more than one person to complete all the tasks.

This video walks through User Sync setup: [![Play](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-pardot-264-0-0-production-enus/864e67ce-192a-4d97-89ab-8d51fa12721d/resources-global/_corporate/images/play_btn.png) Manage Engagement Users with Salesforce User Sync (English Only)](https://salesforce.vidyard.com/watch/3MP9hCgoPZyusfT7FfGa2Q).

## User Management

Here’s how user management works after user management is transferred to Salesforce.

- An Account Engagement user record is created for any user assigned to Account Engagement in Salesforce. You can assign users individually, or based on public group, role, or role and subordinates.
- The Salesforce user record is the source of truth. All Account Engagement user fields update to match the Salesforce record.
- When a user sends an email in Account Engagement, the email is sent from the email address on their Salesforce user record.
- Account Engagement user alerts and notifications are sent to their Salesforce email.
- If an assigned user is in the recycle bin in Engagement, the user record is restored.
- To delete an Account Engagement user, unassign them in Salesforce. Unassigning a user sends their record to the recycle bin in Engagement.
- If there’s an Account Engagement user with the same email address as a Salesforce user but they’re not mapped, User Sync skips them. A new Account Engagement user record isn’t created and the existing user profile isn’t synced.
- Changes to user records in Salesforce typically sync within 10 minutes. If you have tens of thousands of users, the sync can take up to an hour.

## Salesforce Profiles and Account Engagement Roles

When you assign users to Account Engagement, you add them to the Marketing Users group or the Sales Users group. User group assignments can be used for sharing rules, and they correspond to default Account Engagement role assignments.

Salesforce profiles are mapped one-to-one to Account Engagement user roles, but some scenarios require a more granular Salesforce profile. If your users that share a Salesforce profile need different levels of access in a business unit, you can give a user a more granular profile.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-pardot-264-0-0-production-enus/864e67ce-192a-4d97-89ab-8d51fa12721d/images/icon_example.png)

Example Jon and Deepa both have the Marketing profile in Salesforce. Jon needs the Marketing Manager role in the Europe business unit, and Deepa needs the Marketing role. Because Jon and Deepa share the original profile, and profiles are mapped one-to-one to user roles, the Salesforce admin creates a unique profile for Jon. The Europe business unit admin maps the new profile to the correct Account Engagement user role.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-pardot-264-0-0-production-enus/864e67ce-192a-4d97-89ab-8d51fa12721d/images/icon_important.png)

Important Assign admins and most other Account Engagement users to the Marketing User group in Salesforce. The Sales User group is only for sales reps who need restricted access to Account Engagement.

After users are assigned to Account Engagement, the Account Engagement admin can update the profile-to-role mapping table for the Marketing User group, or leave the default mapping in place.

Here’s how roles are determined by default:

- Users in the Sales Users group always inherit the Sales role in Account Engagement. This role mapping can’t be edited.
- Users in the Marketing Users group have their Salesforce profile mapped to the Marketing role in Account Engagement. This mapping is editable.
- If the Account Engagement admin who created the business unit is in the Marketing Users group, they retain the Account Engagement admin role.

This chart shows how user assignments translate to default roles. The default Account Engagement role is editable for all users assigned to the Marketing Users group in Salesforce.

![A diagram illustrating the relationship between user assignments in Salesforce and roles in Account Engagement.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-pardot-264-0-0-production-enus/864e67ce-192a-4d97-89ab-8d51fa12721d/pardot/images/mcae_user_sync.png)

#### See Also

- [Assign Salesforce Users to Account Engagement](https://help.salesforce.com/s/articleView?id=mktg.pardot_sf_connector_setup_user_sync_assign_users.htm&release=264.0.0&type=5 "From Marketing Setup in Salesforce, assign users to Account Engagement. You can assign users individually, or based on public group, role, or role and subordinates.")
- [Considerations for Moving to the Latest Version of User Sync](https://help.salesforce.com/s/articleView?id=mktg.pardot_sf_connector_setup_user_sync_legacy_considerations.htm&release=264.0.0&type=5 "If Salesforce User Sync was enabled before July 20, 2020, there are some important things to know before moving to the latest version.")