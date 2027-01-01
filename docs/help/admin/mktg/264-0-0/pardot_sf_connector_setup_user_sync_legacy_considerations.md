---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3ed71b6fbaf9f5ca8a96b7b2ffdc8aa48a639ee68a325a876c6c6e8b0db1abc6
title: Considerations for Moving to the Latest Version of User Sync
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/pardot_sf_connector_setup_user_sync_legacy_considerations.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.pardot_sf_connector_setup_user_sync_legacy_considerations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 174836dcf9779e406a189f21a9c0465939fbdcd3607cc66f088a86a9cd28b535
description: If Salesforce User Sync was enabled before July 20, 2020, there are some important things to know before moving to the latest version.
products:
  - Marketing
  - Marketing Cloud Account Engagement
release: "264"
---
# Considerations for Moving to the Latest Version of User Sync

If Salesforce User Sync was enabled before July 20, 2020, there are some important things to know before moving to the latest version.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <span>All Account Engagement Editions</span> where Salesforce User Sync was enabled before July 20, 2020</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-pardot-264-0-0-production-enus/864e67ce-192a-4d97-89ab-8d51fa12721d/images/icon_note.png)

Note Pardot is now known as Marketing Cloud Account Engagement. We wish we could snap our fingers to update the name everywhere, but you can expect to see the previous name in a few places until we replace it, including in the app itself.

- After User Sync is enabled, assignments are no longer solely profile-based. Users can be assigned to Account Engagement by public group membership, role, role and subordinates, or individually.
- Make sure you review User Sync Basics before you transfer user management to Salesforce.
- After transferring user management, the User Sync section on the Salesforce connector screen is used only for updating how Salesforce profiles map to Account Engagement user roles. The old User Sync settings are replaced by this default behavior.
    
     
    | Setting | New Default Behavior |
    | --- | --- |
    | Update Pardot user role when a user's Salesforce profile changes | Users inherit their roles from the Map Salesforce Profiles to Pardot Roles table in user sync settings. |
    | Move Pardot user to the recycle bin when they no longer have an assigned profile | Profile-based user assignment doesn’t exist. |
    | Skip Salesforce user whose email address matches an existing user record in Pardot | If there’s a user in Account Engagement with the same CRM username or email address, User Sync skips them and doesn’t create a new Account Engagement user record. |

#### See Also

- [User Sync Basics](https://help.salesforce.com/s/articleView?id=mktg.pardot_sf_connector_setup_user_sync_considerations.htm&release=264.0.0&type=5 "User Sync moves Account Engagement user access settings to Marketing Setup in Salesforce. Synced user records in Account Engagement are read-only and inherit information from Salesforce.")