---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5179f9f6eecfda7edc4269fed3e19e19003f94ebed4ea182a946f0a5c1cb0f89
title: Manage Users with Salesforce User Sync
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/pardot_sf_connector_setup_user_sync_parent.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.pardot_sf_connector_setup_user_sync_parent.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a55d242f56cff1bbb65fbd779740c5bc6a85f77783fadfec05f996e185c1a16e
description: Salesforce User Sync is the simplest way to manage Account Engagement user access. This feature permanently transfers user management to Salesforce so that you can add or remove Account Engagement users from Salesforce Marketing Setup.
products:
  - Marketing
  - Marketing Cloud Account Engagement
release: "264"
---
# Manage Users with Salesforce User Sync

Salesforce User Sync is the simplest way to manage Account Engagement user access. This feature permanently transfers user management to Salesforce so that you can add or remove Account Engagement users from Salesforce Marketing Setup.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <span>All Account Engagement Editions</span></td></tr></tbody></table>

The process to set up User Sync varies depending on when your business unit was created and whether you’re using the legacy version. Check your status to [find out which Salesforce Help to use](https://help.salesforce.com/s/articleView?id=mktg.pardot_user_sync_status.htm&release=264.0.0&type=5 "Salesforce User Sync was updated on July 20, 2020 with the Summer ’20 release. The process for User Sync setup varies depending on when your business unit was created and if you currently use the legacy version. You can check the current User Sync status in your Business Unit Settings.").

- **[Find the Right User Sync Documentation](https://help.salesforce.com/s/articleView?id=mktg.pardot_user_sync_status.htm&release=264.0.0&type=5)**  
    Salesforce User Sync was updated on July 20, 2020 with the Summer ’20 release. The process for User Sync setup varies depending on when your business unit was created and if you currently use the legacy version. You can check the current User Sync status in your Business Unit Settings.
- **[Considerations for Moving to the Latest Version of User Sync](https://help.salesforce.com/s/articleView?id=mktg.pardot_sf_connector_setup_user_sync_legacy_considerations.htm&release=264.0.0&type=5)**  
    If Salesforce User Sync was enabled before July 20, 2020, there are some important things to know before moving to the latest version.
- **[User Sync Basics](https://help.salesforce.com/s/articleView?id=mktg.pardot_sf_connector_setup_user_sync_considerations.htm&release=264.0.0&type=5)**  
    User Sync moves Account Engagement user access settings to Marketing Setup in Salesforce. Synced user records in Account Engagement are read-only and inherit information from Salesforce.
- **[Map Salesforce and Account Engagement Usernames](https://help.salesforce.com/s/articleView?id=mktg.pardot_sf_connector_setup_map_users.htm&release=264.0.0&type=5)**  
    If you have existing Account Engagement users, map them to their user record in Salesforce before you proceed with Salesforce User Sync. If users aren’t mapped, the system ignores those users and they don’t sync. For business units without User Sync, map users and then enable Salesforce Single Sign-on (SSO). Salesforce credentials are required to access Account Engagement.
- **[Assign Salesforce Users to Account Engagement](https://help.salesforce.com/s/articleView?id=mktg.pardot_sf_connector_setup_user_sync_assign_users.htm&release=264.0.0&type=5)**  
    From Marketing Setup in Salesforce, assign users to Account Engagement. You can assign users individually, or based on public group, role, or role and subordinates.
- **[Transfer User Management to Salesforce](https://help.salesforce.com/s/articleView?id=mktg.pardot_setup_user_sync_transfer.htm&release=264.0.0&type=5)**  
    After your Salesforce admin has assigned users to Account Engagement, your Account Engagement admin can map Salesforce profiles to user roles in Account Engagement. Then, the Account Engagement admin transfers user management to Salesforce to create an Account Engagement profile for users assigned from Salesforce.
- **[Update Profile and Role Mapping](https://help.salesforce.com/s/articleView?id=mktg.pardot_sf_connector_setup_user_sync_update.htm&release=264.0.0&type=5)**  
    Salesforce User Sync includes a Map Salesforce Profiles to Account Engagement Roles table on the User Sync tab Account Engagement Settings. An Account Engagement admin can use the table to remap these roles at any time.