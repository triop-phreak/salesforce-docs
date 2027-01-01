---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: dcd2eb3c7d09ff4e7f8a21e4332b102fe7b5c1e79fd8a8c262f2503a4532ac9d
title: Troubleshoot Why a Customer or Partner User Has Unexpected Object or Record Access
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/admin_troubleshoot_external_unexpected.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.admin_troubleshoot_external_unexpected.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6b66b0787dbb142db2125645b5abab2272705dac818e242180791de8a11c4d9c
description: If your customer or partner user can access a record but this access isn’t intended, work through these steps to remediate the issue.
products:
  - Security
  - Salesforce Platform
release: "264"
---
# Troubleshoot Why a Customer or Partner User Has Unexpected Object or Record Access

If your customer or partner user can access a record but this access isn’t intended, work through these steps to remediate the issue.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">The available user and data management options vary according to which Salesforce edition you have.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d63641e60">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d63641e60 ">To access features or complete tasks mentioned in this topic:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d63641e60 ">See the related Help documentation.</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/images/icon_note.png)

Note Before you begin, check if your user has a Customer Community Plus or Partner Community user license. If you’re troubleshooting access for a high-volume user, see [this topic](https://help.salesforce.com/s/articleView?id=platform.admin_troubleshoot_external_hpvu.htm&release=264.0.0&type=5 "If your high-volume community or site users don’t have the expected access to data, work through these steps to identify and fix the problem. High-volume users don’t have roles and are limited in what features can be used to grant them access."). For guest users, see [this topic](https://help.salesforce.com/s/articleView?id=platform.admin_troubleshoot_external_guest.htm&release=264.0.0&type=5 "If unauthenticated guest users don’t see the correct data in your Experience Cloud sites, work through these steps to identify and fix the problem.").

If you’re looking for guidance on troubleshooting access issues for fields, see [this topic](https://help.salesforce.com/s/articleView?id=platform.admin_insufficient_privileges_field.htm&release=264.0.0&type=5 "Your users can experience access issues or insufficient privileges errors if field permissions or other features that control fields aren’t configured correctly."). For troubleshooting access issues for features, see [this topic](https://help.salesforce.com/s/articleView?id=platform.admin_insufficient_privileges_object.htm&release=264.0.0&type=5 "If your users have issues completing a task or accessing a feature, review their assigned permissions.").

![Diagram representing the steps for troubleshooting if an external user has unexpected access.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/access/images/troubleshoot_unexpected_access.png)

1. Check if the user’s base-level object permissions are correct. Go to the user’s detail page in Setup, and click **View Summary**. In the Object Permissions tab, you can see all of the user’s assigned object permissions.
    
    1. If the user has more object permissions than they need, click the permission's row-level action, and then click **Access Granted By** to see which profile, permissions sets, or permission set groups are granting this access. You can change the user’s profile or remove their permission set or permission set group assignments. You can also modify the included permissions, but doing so affects all users assigned the same profile, permission set, or permission set group.
    
    If the object permissions are correct, move to the next step. This issue is related to record access.
2. Review who does have access to the specific record. In Lightning Experience, click **Sharing Hierarchy** from the Action Menu on the record. In Salesforce Classic, click **Sharing** on the record, then click **Expand List**. The Sharing Hierarchy page shows the users, groups, roles, and territories that have access to the record. In Lightning Experience, click **View** to see reasons for access, including the name of the sharing mechanism that grants access.
    
    From the sharing reasons, you can find that the user has access because they have a certain role or they’re a member of a specific public group. Depending on your sharing configuration, you can update the user’s assignments or update the sharing rule or manual share that grant access.
    
    If you don’t see the user listed as being shared the record, move to the next step.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/images/icon_note.png)
    
    Note If you don’t see the Sharing Hierarchy option and you have the right permissions, make sure that this option is added to the page layout.
3. Review Experience Cloud-specific sharing features.
    1. Review your sharing sets on the Digital Experiences > Settings page. Make sure that the correct profiles are selected and the access mapping is configured correctly. Also keep in mind that access granted to users via a sharing set isn’t extended to their superiors in the role hierarchy.
    2. Review your share groups for each of the sharing sets. Make sure that the correct members are added to the share group. Keep in mind that share group members can access any records owned by high-volume users associated with the sharing set, even if the objects aren’t defined in the sharing set.
    3. Review your account relationship data sharing rules on the Sharing Settings page. Make sure that the correct users are given access, the account relationship type is correct, and the account relationship is configured as you intended.
4. Review Experience Cloud settings that affect access.
    1. Grant site users access to related cases: For Customer Community Plus users, if enabled, users with this license can view and edit cases in which they’re listed as the contact. This setting is enabled by default.
    2. Super user access: Partner super users can get insights into the records of other partner users who are at their role level or below them in the account role hierarchy. Customer Community Plus users with the Portal Super User permission can access more records and data.
    3. Roles: Make sure that the user is assigned the correct role and the external account hierarchy is set up correctly. Users can view and edit all data owned by or shared with users below them in the hierarchy.
5. Check Apex-managed sharing. For custom objects, if you’re sharing records programmatically by using Apex, verify that your code is working correctly.