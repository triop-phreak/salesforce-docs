---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 51c4f41b9047d3acadcd273ce7c83af6ae639d151b776abe853c8abd6acf54fe
title: Create Roles for Care Team Members
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/admin_care_team_roles.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.admin_care_team_roles.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9923599667c68404c272632c4bd1b0efd952e18c737da67aa5b97515a17c7d2e
description: Care team member roles define the access that members have to information in the care plan.
products:
  - Health
release: "264"
---
# Create Roles for Care Team Members

Care team member roles define the access that members have to information in the care plan.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health
                Cloud</p>
            </td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d181783e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d181783e66 ">To set up case teams for care teams:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d181783e66 ">
              <p>Customize Application</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Manage Users</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d181783e66 ">To add team members:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d181783e66 ">Edit on cases</td>

          </tr>
        </tbody>
      </table>

Every member has a unique role to play in caring for the patient, such as primary care physician, caregiver, or case manager. Roles determine access to patient information, like read only or read/write access. You create a list of roles that care coordinators select from when assigning roles to new care team members. The patient role is automatically assigned during the patient conversion process in Health Cloud and the care coordinator can be assigned during that process, as well.

Salesforce offers a user role hierarchy that you can use together with sharing settings to determine the levels of access users have to your organization’s data. Roles within the hierarchy affect access on key components like records and reports. Unlike standard Salesforce roles, the access you provide with care team roles applies only to Case records. When an internal user who is a member of the care team already has a standard Salesforce role, they retain access that comes with their standard role.

When you set up roles for care team membership, you can include internal users who are already in your organization, and external contacts. (Contacts are the people associated with the patient such as family members or specialists outside of your organization.) For each contact, you can store various kinds of information, such as phone numbers, addresses, titles, and roles. In addition, if you’ve set up Communities, you can make the contact an Experience Cloud site user and add them to the patient Experience Cloud site. That way, they can see the care plan and collaborate in the feed, if given access.

Health Cloud uses two roles, Care Coordinator and Patient, during patient conversion, and they appear as labels throughout the app. To customize the role labels, clone the Careplan Role Care Coordinator or Careplan Role Patient metadata types in Health Cloud Settings, and rename them. For example, you can change Care Coordinator to Care Manager, if your organization uses that name for the role.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_note.png)

Note Salesforce Experience Cloud provides the collaboration support for Health Cloud. Some of the collaborative features are available only when you enable Experience Cloud and create a site.

1. Assign the "Manage Users" user permission to the users who will be handling the care team roles.
    
    You can do this one by one for individual users, or use profiles for multiple users.
2. From Setup, in the Quick Find box, enter Case Team Roles, and then select **Case Team Roles**.
3. Click **New**.
4. Enter a name for the role.
5. From the Case Access picklist, select the role's level of access to cases. Access levels are:
    
     
    | Access Level | Description |
    | --- | --- |
    | Read/Write | User can view and edit the record and add associated records, notes, and attachments to it. |
    | Read Only | User can view the record and add associated records to it. The user can’t edit the record or add notes or attachments. |
    | Private | User can’t access the record. |
6. Click **Save**. Alternatively, click **Save & New** to save the role and begin creating another role.
7. Select **Visible in Customer Portal** so that care team members with this role are visible to Experience Cloud site members.
    
    The care team member roles are now available to assign to different care team members.
8. Save your changes.

#### See Also

- [_Salesforce Help_: Create Case Team Roles](https://help.salesforce.com/apex/HTViewHelpDoc?id=caseteam_roles.htm&language=en_US)
- [Customize Care Team Roles](https://help.salesforce.com/s/articleView?id=ind.admin_customize_delivered_roles.htm&release=264.0.0&type=5 "The roles that people have in the healthcare world are incredibly varied. So you have the flexibility to change the standard Health Cloud roles to ones that reflect how your organization works.")