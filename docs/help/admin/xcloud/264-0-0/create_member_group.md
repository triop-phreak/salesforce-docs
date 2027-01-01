---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7cf3715afec8bc901305db2ef80f1045ab1e50c908c67340f7ac4fb06f368267
title: Create Member Groups
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/create_member_group.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.create_member_group.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3d4b0e276f43f000534bedafe507fbfff58295ffa70070410a063f2c5979db42
description: Individual and corporate members of a loyalty program can be added to a group. As part of a group, members can pool points together. Based on a member's contribution percentage towards a group, the points earned by a member are transferred to the member's groups.
products:
  - Loyalty Management
release: "264"
---
# Create Member Groups

Individual and corporate members of a loyalty program can be added to a group. As part of a group, members can pool points together. Based on a member's contribution percentage towards a group, the points earned by a member are transferred to the member's groups.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Developer</strong>, and <strong>Unlimited</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Orgs that have the B2C - Loyalty Management Plus or the Loyalty Management - Advanced license enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d32485e72">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d32485e72 ">To create a member group:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d32485e72 ">Loyalty Management</td>

          </tr>
        </tbody>
      </table>

1. On the Loyalty Program tab of the Loyalty Management app, select the program for which you want to create a member group.
2. On the Loyalty Program Members related list, click **New**.
3. In the Member Type field, select **Group**.
4. Complete these required fields for a Group type member:
    
     
    | Field | Description |
    | --- | --- |
    | Membership Number | The unique membership number of the group. |
    | Group Name | The name of the group. |
    | Enrollment Date | The date on which the group enrolled into the loyalty program. |
5. In the Group Created By field, specify the loyalty program member who is either creating the group or has requested for the creation of the group.
6. Save your changes.

On the group's Loyalty Member record, click **Add Members to Group** on the Group Members related list to add Individual or Corporate type members to the group.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-loyalty_management-264-0-0-production-enus/ec3073df-59b1-4293-a48d-b2ac25ce9914/images/icon_note.png)

Note Associated Groups is another related list that's added to the group's Loyalty Member record by default. This related list is for Individual and Corporate type members. To remove the Associated Groups related list for Group type members, see [Update the Layout of Loyalty Program Member Record Page](https://help.salesforce.com/s/articleView?id=xcloud.loyalty_group_record_layout.htm&type=5&language=en_US).

After a group is created, members can view the details of the group on the loyalty program's site created using the Loyalty Member Portal template. To review the details of a group, a member must open the group's Loyalty Program Member record.