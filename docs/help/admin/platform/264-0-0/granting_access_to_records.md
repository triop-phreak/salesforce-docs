---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0cd476168d9f7a72d5e20c67120e9e064decd0dad7eceb865e12a6ea6a427a35
title: Manual Sharing
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/granting_access_to_records.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.granting_access_to_records.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5dfa75f7b188ee3ac4a36f7cfd20143b1f8ae2b934e3d0deef03800c9c450e76
description: Manual sharing allows users to share individual records with other users, public groups, and roles.
products:
  - Security
  - Salesforce Platform
release: "264"
---
# Manual Sharing

Manual sharing allows users to share individual records with other users, public groups, and roles.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

Manual shares are used for one-off access exceptions, when sharing rules or other features can't be used to grant the intended access. For example, it's necessary to share a single opportunity with a coworker for collaboration, but you don't want to share any other opportunities that the record owner or their role own. Manual sharing is also useful for sharing records for special projects or coverage while coworkers are away.

Sometimes, granting access to one record includes access to all its associated records. For example, if you grant another user access to an account, the user automatically has access to all the opportunities and cases associated with that account.

## Creation of Manual Shares

To grant access to a record using manual sharing, you must be one of the following users.

- The record owner
- A user in a role above the owner in the hierarchy (if your organization’s sharing settings control access through hierarchies)
- A user with the Modify All Records permission for the object
- A Salesforce admin

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/images/icon_note.png)

Note

- If you’re manually sharing an opportunity, contact, or case, the users you share it with must have at least Read access to the associated parent account via sharing features or you must have the ability to also share the account. You have the ability to share the account if you are the account owner, are a Salesforce admin, are above the account owner in the role hierarchy, and or have the Modify All Records permission on accounts. If you have the ability to share the account itself, the users you share the opportunity, contact, or case with are automatically given Read access to the parent account.
- If you’re sharing an account, the access level for its child opportunities, cases, and contacts can’t be greater than the account owner’s default access from organization-wide defaults and the owner’s role. You can only grant a greater level of access if you’re a Salesforce admin, have the Modify All Records permission on Account, or have the Modify All Data user permission.

## Deletion of Manual Shares

By default, if a record owner changes, Salesforce deletes any manual shares on the record, which can cause users to lose access. You can change this behavior with the org-level setting “Keep manual shares when transferring records.” For more information, [see this topic in Salesforce Help](https://help.salesforce.com/s/articleView?id=platform.security_sharing_keep_manual_transfer.htm&release=264.0.0&type=5 "By default, when ownership of a record is transferred, Salesforce deletes manual shares on the record, which can cause users to lose record access. Enable the “Keep manual shares when transferring records” setting to retain manual shares when a record’s owner changes.").

Review these additional considerations about the deletion of manual shares when this setting isn’t enabled:

- When account ownership is transferred, manual shares created by the original account owner on child opportunity, case, and contact records are also deleted.
- When the parent account for an opportunity or case changes, manual shares for the opportunity or case are deleted if the user making the change isn’t allowed to share the new parent account. But when the new parent account owner, someone above them in the role hierarchy, or a Salesforce admin changes the parent account, the manual shares aren’t deleted. Manual shares also aren't deleted if the recipient already has access to the parent account.
- When the parent account for a contact associated with a portal or community user changes, manual shares for custom object records that were shared with the portal or community user are deleted.
- When an opportunity is closed and the owner of the opportunity’s parent account changes, manual shares for the opportunity are deleted even when opportunity splits are enabled.

- **[Grant Access to Records with Manual Sharing in Lightning Experience](https://help.salesforce.com/s/articleView?id=platform.granting_access_to_records_lex.htm&release=264.0.0&type=5)**  
    Give specific users access to an individual record with manual sharing.
- **[Grant Access to Records with Manual Sharing in Salesforce Classic](https://help.salesforce.com/s/articleView?id=platform.granting_access_to_records_classic.htm&release=264.0.0&type=5)**  
    Use manual sharing to give specific other users access to an individual record.
- **[Manual Sharing Considerations](https://help.salesforce.com/s/articleView?id=platform.manual_sharing_considerations_lex.htm&release=264.0.0&type=5)**  
    When you grant access to records with manual sharing, there are some considerations to keep in mind.