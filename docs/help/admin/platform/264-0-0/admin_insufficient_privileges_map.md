---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a65be21eff1b2cc3679e8a5f3c088c19fa8ab9f3bd1da1619116c8dd57292704
title: Troubleshoot Object and Record Access Issues
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/admin_insufficient_privileges_map.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.admin_insufficient_privileges_map.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b0fbd251113b6dd5375a211353bdfa80e73656ed96e5ddebf2f1f1827423a423
description: Your users can experience access issues or insufficient privileges errors if object permissions or record-access features aren’t configured correctly.
products:
  - Security
  - Salesforce Platform
release: "264"
---
# Troubleshoot Object and Record Access Issues

Your users can experience access issues or insufficient privileges errors if object permissions or record-access features aren’t configured correctly.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">The available user and data management options vary according to which Salesforce edition you have.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
          <colgroup>
            <col style="width:50%">
            <col style="width:50%">
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d5681e64">User
                Permissions Needed</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d5681e64 ">To access features or complete tasks mentioned in this
                topic:</td>

              <td class="slds-cell-wrap" style="vertical-align:top;" headers="d5681e64 ">See the related Help documentation.</td>

            </tr>
          </tbody>
        </table>

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/images/icon_tip.png)

Tip Instead of completing this task manually, get help from Setup with Agentforce. For example, tell the Setup agent, “Confirm that Ada Balewa doesn't have the ability to edit opportunities.” For more information, see [User Access Management in Setup with Agentforce](https://help.salesforce.com/s/articleView?id=xcloud.setup_agentforce_user_access.htm&language=en_US).

- **[Troubleshoot Why a User Doesn’t Have Correct Access to a Record](https://help.salesforce.com/s/articleView?id=platform.admin_insufficient_privileges_map.htm&release=264.0.0&type=5)**  
    If your user can’t access a record, work through these steps to identify and fix the problem.
- **[Troubleshoot Why a User Has Unexpected Access to a Record](https://help.salesforce.com/s/articleView?id=platform.admin_insufficient_privileges_map.htm&release=264.0.0&type=5)**  
    If your user can access a record, but this access isn’t intended, work through these steps to remediate the issue.

## Troubleshoot Why a User Doesn’t Have Correct Access to a Record

If your user can’t access a record, work through these steps to identify and fix the problem.

![Troubleshooting flowchart for if a user can't access a record or object, depicting same steps as in topic.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/access/images/record_missing_flowchart.png)

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/images/icon_note.png)

Note These steps focus on troubleshooting within Setup. If you have Event Monitoring, you can use the [Insufficient Access Event Type](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_eventlogfile_insufficientaccess.htm) to review errors related to insufficient record access.

1. Check if the user has the relevant object permissions. Go to the user’s detail page in Setup, and click **View Summary**. In the Object Permissions tab, you can see all of the user’s assigned object permissions.
    1. Missing object permissions: Give the user the required object permissions. We recommend that you use permission sets and permission set groups to assign permissions. When possible, reuse existing permission sets and permission set groups, rather than creating new ones tailored to a specific user. However, make sure that you don’t assign more permissions than the user needs.
    2. Correct object permissions: Move to the next step. This issue involves record access, not object permissions.
2. Check the organization-wide default sharing settings for the object on the Sharing Settings Setup page.
    
    1. Public Read/Write: There are no regular access restrictions for this object’s records. Move to step 12 for additional features that can possibly restrict access.
    2. Controlled by Parent: The parent object controls access. Start step 2 again for the parent object.
    3. Private: Only record owners and users above them in the role hierarchy can access this object. If you expected more permissive org-wide default access, update the setting. If this default setting is expected, move to the next step.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/images/icon_note.png)
    
    Note If the object is a custom object, you can prevent users above the owner in the role hierarchy from accessing records by disabling **Grant Access Using Hierarchies**. Verify that this setting is as expected.
3. Review who does have access to the specific record and how, because this list can help inform why your user is missing access. In Lightning Experience, click **Sharing Hierarchy** from the Action Menu on the record. In Salesforce Classic, click **Sharing** on the record, and then click **Expand List**. The Sharing Hierarchy page shows the users, groups, roles, and territories that have access to the record. In Lightning Experience, clicking **View** shows reasons for access, including the name of the sharing mechanism that grants access. If a restriction rule blocks access to the record, a message is shown to confirm that access is blocked.
    
    If you expected your user to receive access through one of the listed reasons, you can jump directly to that feature. For example, you thought your user was part of a public group that’s the target of a sharing rule. You can investigate if the user is added to the public group and if the sharing rule is configured correctly. If you don’t see any potential investigation paths, move to the next step to continue the troubleshooting walkthrough.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/images/icon_note.png)
    
    Note If you don’t see the Sharing Hierarchy option and you have the right permissions, make sure that it’s added to the page layout.
4. Check the user’s role in relation to the record owner. You can find this information on the users’ detail pages and review the role hierarchy on the Roles page in Setup. Check to make sure that both users are in the correct role. Users have automatic access to records if they’re the record owner, higher in the role hierarchy than the record owner, or the administrator. Roles can also be the target of sharing rules or manual shares. If the roles of either user are incorrect, you can edit them. Otherwise, move to the next step.
5. Review the user’s public groups from their user detail page. Check to make sure that the user is included in the intended groups, which can be used to grant record access via sharing rules, manual sharing, or other features. You can review where a public group is used by clicking **View Summary** on its detail page.
    
    To add the user to any public groups, go to the Public Group page in Setup. If this fix doesn’t solve the issue, move to the next step.
6. Review your sharing rules on the Sharing Settings Setup page. Is there a sharing rule that exists that was intended to give access to the user?
    
    1. No: If you believe other users require access to this record and other records that have the same owner or matching criteria, create a new sharing rule. If creating a sharing rule doesn’t work for your requirements, you can manually share the record with the one user.
    2. Yes: Review the sharing rule to make sure that the sharing rule includes the correct records, the rule has the correct access level, and the intended user is actually part of the group, role, or territory targeted by the sharing rule.
    
    If updating or creating sharing rules doesn’t solve your issue, move to the next step.
7. Check your queues in Setup. Make sure that they’re configured as expected and that the user has the correct membership. Remember that users can be added directly to queues or via roles, groups, or territories. If you don’t use queues or your queues aren’t the source of the issue, move to the next step.
8. Check your teams for accounts, opportunities, and cases in Setup. Make sure that the user is part of the correct teams and has read-only or read/write access as intended. If you don’t use teams or your teams aren’t the source of the issue, move to the next step.
9. Review your territories. Check that the user is included in the territories, and that the record is under the correct territory where the user is a member. If you don’t use Enterprise Territory Management or your territory setup isn’t the issue, move to the next step.
10. Review manual shares for the specific record. If the user previously had access via manual sharing, but they lost this access, find out if one of these events occurred.
    
    1. The record owner changed, causing the manual share to be removed.
    2. The record owner, an administrator, or a user above the owner in the role hierarchy removed the manual share using the Sharing button on the record detail page.
    3. An active restriction rule blocks access to the record because the rule’s user criteria includes the user, but the record criteria isn’t met.
    
    If needed, you can manually share the record with the user again. If this action doesn’t solve your issue, move to the next step.
11. Check Apex-managed sharing. For custom objects, if you’re sharing records programmatically using Apex, verify that your code is working correctly. If you don’t use Apex-managed sharing or this feature isn’t the issue, move to the next step.
12. Verify if any of these features restrict access to the user.
    1. Restriction rules prevent users from accessing records if they meet certain criteria. You can see if you have restriction rules for an object in Object Manager.
    2. Custom Apex logic can be used to restrict users’ access to data.

## Troubleshoot Why a User Has Unexpected Access to a Record

If your user can access a record, but this access isn’t intended, work through these steps to remediate the issue.

![Troubleshooting flowchart for if a user has unexpected access to a record or object, depicting same steps as in topic.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/access/images/record_unexpected_flowchart.png)

1. Check if the user’s base-level object permissions are correct. Go to the user’s detail page in Setup, and click **View Summary**. In the Object Permissions tab, you can see all of the user’s assigned object permissions.
    
    1. If the user has more object permissions than they need, click the permission's row-level action, and then click **Access Granted By** to see which profile, permissions sets, or permission set groups are granting this access. You can change the user’s profile or remove their permission set or permission set group assignments. You can also modify the included permissions, but doing so affects all users assigned the same profile, permission set, or permission set group.
        
        Remember that if users are assigned the View All Records or Modify All Records permissions for an object, they have access to all records of that object, regardless of the sharing settings. The same applies for the View All Data or Modify All Data user permissions. You can review sharing overrides in the object’s details on the Sharing Settings Setup page.
    
    If the object permissions are correct, move to the next step. This issue is related to record access.
2. Review who does have access to the specific record. In Lightning Experience, click **Sharing Hierarchy** from the Action Menu on the record. In Salesforce Classic, click **Sharing** on the record, then click **Expand List**. The Sharing Hierarchy page shows the users, groups, roles, and territories that have access to the record. In Lightning Experience, clicking **View** shows reasons for access, including the name of the sharing mechanism that grants access.
    
    From the sharing reasons, you can find that the user has access because they have a certain role or they’re a member of a specific public group. Depending on your sharing configuration, you can update the user’s assignments, or the sharing rule or manual share that grant access.
    
    If you don’t see the user listed as being shared the record, move to the next step.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/images/icon_note.png)
    
    Note If you don’t see the Sharing Hierarchy option and you have the right permissions, make sure that it’s added to the page layout.
3. Check Apex-managed sharing. For custom objects, if you’re sharing records programmatically using Apex, verify that your code is working correctly.

#### See Also

- [Additional Considerations for Troubleshooting Access Issues](https://help.salesforce.com/s/articleView?id=platform.admin_troubleshoot_considerations.htm&release=264.0.0&type=5 "Review these object-specific considerations and additional features that can affect what your users can see or access.")
- [Permission Sets](https://help.salesforce.com/s/articleView?id=platform.perm_sets_overview.htm&release=264.0.0&type=5 "A permission set is a collection of settings and permissions that give users access to various tools and functions. Permission sets extend users’ functional access without changing their profiles and are the recommended way to manage your users’ permissions.")
- [Viewing Which Users Have Access to Your Records in Lightning Experience](https://help.salesforce.com/s/articleView?id=platform.viewing_which_users_have_access_lex.htm&release=264.0.0&type=5 "When viewing a record, you can view a list of users who have been granted access to the record through sharing. The list includes their access level and an explanation and shows every user who has access that’s greater than the org-wide default settings.")
- [Organization-Wide Sharing Defaults](https://help.salesforce.com/s/articleView?id=platform.security_sharing_owd_about.htm&release=264.0.0&type=5 "Define the default access that users have to records they don't own with organization-wide sharing settings. Organization-wide sharing settings can be set separately for custom objects and many standard objects. You can set different levels of access for internal and external users.")
- [Controlling Access Using the Role Hierarchy](https://help.salesforce.com/s/articleView?id=platform.security_controlling_access_using_hierarchies.htm&release=264.0.0&type=5 "Determine whether users have access to records they don’t own, including records to which they don’t have sharing access, but someone below them in the hierarchy does.")
- [Manual Sharing](https://help.salesforce.com/s/articleView?id=platform.granting_access_to_records.htm&release=264.0.0&type=5 "Manual sharing allows users to share individual records with other users, public groups, and roles.")