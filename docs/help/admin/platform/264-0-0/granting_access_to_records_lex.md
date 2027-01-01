---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3d6d6daebfd1543df346b292e2d9efb267094907b8d8ab7a9fb301d140bd702a
title: Grant Access to Records with Manual Sharing in Lightning Experience
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/granting_access_to_records_lex.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.granting_access_to_records_lex.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 002086306d330b6f8abc7cde8e264ccfe01261503b8f4fb0119caac7e2928bf4
description: Give specific users access to an individual record with manual sharing.
products:
  - Security
  - Salesforce Platform
release: "264"
---
# Grant Access to Records with Manual Sharing in Lightning Experience

Give specific users access to an individual record with manual sharing.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

For example, the owner of a record wants to share a single case record with a coworker, because that coworker has experience resolving similar issues. The record owner creates a manual share that opens up access to only the one case record for their coworker (and users above the coworker in the role hierarchy). In this scenario, creating a manual share is easier and more secure than a sharing rule.

1. Click **Sharing** on the record that you want to share.
    
    ![An account record with the Sharing button highlighted.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/access/images/sharing_lightning_experience.png)
2. In the Search box, enter the groups, users, roles, or territories to add.
    
    Use the search dropdown to filter for a group type. Depending on the data in your org, your options can include:
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d18788e112">Type</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d18788e115">Description</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d18788e112 ">Managers Groups</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d18788e115 ">All direct and indirect managers of a user.</td>

              </tr>
              <tr class="">
                <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d18788e112 ">Manager Subordinates Groups</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d18788e115 ">Managers and all the direct and indirect reports that they manage.</td>

              </tr>
              <tr class="">
                <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d18788e112 ">Public Groups</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d18788e115 ">All public groups defined by your administrator.</td>

              </tr>
              <tr class="">
                <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d18788e112 ">Users</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d18788e115 ">All users in your org. Doesn’t include portal users.</td>

              </tr>
              <tr class="">
                <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d18788e112 ">Roles</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d18788e115 ">All roles defined for your org, including all users in each role.</td>

              </tr>
              <tr class="">
                <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d18788e112 ">Roles and Subordinates</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d18788e115 ">
                  <p>Deprecated. Use Roles and Internal Subordinates instead. Previously used
                    for users in the role plus all users in roles below that role in the
                    hierarchy.</p>
                  <p style="margin-bottom:0;">In Salesforce orgs created before February 8, 2024 that enabled
                    digital experiences before Winter ’26, manual shares accessible to Roles and
                    Subordinates were automatically converted to be shared with Roles, Internal
                    and Portal Subordinates. To secure external users’ access, remove Roles,
                    Internal, and Portal Subordinates from the Share With list of your manual
                    shares. Add Roles and Internal Subordinates instead.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d18788e112 ">Roles and Internal Subordinates</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d18788e115 ">All roles defined for your org. Includes all users in the specified role
                  and all users in roles below that role. Doesn’t include partner portal and
                  Customer Portal roles.</td>

              </tr>
              <tr class="">
                <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d18788e112 ">Roles, Internal and Portal Subordinates</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d18788e115 ">Adds a role and its subordinate roles. Includes all users in that role plus
                  all users in roles below that role. Only available when digital experiences is
                  enabled for your org and Experience Cloud site users are created with external
                  account roles other than a shared person account role. Includes site and portal
                  users.</td>

              </tr>
              <tr class="">
                <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d18788e112 ">Territories</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d18788e115 ">For orgs that use territory management, all territories defined for your
                  org, including all users in each territory. Only the territories in the active
                  territory model are available.</td>

              </tr>
              <tr class="">
                <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d18788e112 ">Territories and Subordinates</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d18788e115 ">For orgs that use territory management, all users in the territory plus the
                  users below that territory. Only the territories in the active territory model
                  are available.</td>

              </tr>
            </tbody>
          </table>
3. Choose the access level for the record that you’re sharing and any associated records that you own.
    
     
    | Access Level | Description |
    | --- | --- |
    | Full Access | User can view, edit, delete, and transfer the record. User can also extend sharing access to other users. But the user can’t grant Full Access to other users. |
    | Read/Write | User can view and edit the record, and add associated records, notes, and attachments to it. |
    | Read Only | User can view the record, and add associated records to it. They can’t edit the record or add notes or attachments. |
    | Private | User can’t access the record in any way. |
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/images/icon_note.png)
    
    Note
    
    - If you’re sharing an opportunity, contact, or case, the users you share it with must have at least Read access to the associated parent account via sharing features or you must have the ability to also share the account. You have the ability to share the account if you are the account owner, are a Salesforce admin, are above the account owner in the role hierarchy, and or have the Modify All Records permission on Account. If you have the ability to share the account itself, the users you share the opportunity, contact, or case with are automatically given Read access to the parent account.
    - If you’re sharing an account, the access level for its child opportunities, cases, and contacts can’t be greater than the account owner’s default access from organization-wide defaults and the owner’s role. You can only grant a greater level of access if you’re a Salesforce admin, have the Modify All Records permission on Account, or have the Modify All Data user permission.
    - Contact Access isn’t available when the org-wide default for contacts is set to Controlled by Parent.
4. Save your changes.

On the Sharing page, you can click **Edit** for a summary of the groups of users that this record is shared with. For full details on who has access to the record, click **View Sharing Hierarchy**.

#### See Also

- [Manual Sharing Considerations](https://help.salesforce.com/s/articleView?id=platform.manual_sharing_considerations_lex.htm&release=264.0.0&type=5 "When you grant access to records with manual sharing, there are some considerations to keep in mind.")