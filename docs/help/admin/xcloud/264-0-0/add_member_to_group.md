---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0214480155406846db2e99a9f8a2bea5093b96d3e1ec0fe4dc0a1f6200f09ad9
title: Add Members to a Group
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/add_member_to_group.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.add_member_to_group.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9e709ebcfe40979e3d31e7a13d22060b59bee393dfe981bb46a7f528f4c00de1
description: After you create a group, you can add Individual or Corporate type loyalty program members to the group. Members of a group can contribute nonqualifying points to the group's point balances.
products:
  - Loyalty Management
release: "264"
---
# Add Members to a Group

After you create a group, you can add Individual or Corporate type loyalty program members to the group. Members of a group can contribute nonqualifying points to the group's point balances.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in&nbsp;<strong>Enterprise</strong>,&nbsp;<strong>Performance</strong>, <strong>Unlimited</strong>, and&nbsp;<strong>Developer</strong>&nbsp;Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Orgs that have the B2C - Loyalty, B2C - Loyalty Plus, B2B - Loyalty, Loyalty Management - Growth, or Loyalty Management - Advanced license enabled</td></tr></tbody></table>

To add an Individual or a Corporate type member to a group, use these ways:

- Click **Add Member** on the Group Members related list on a Group type Loyalty Program Member record.
- Click **Add Member to Group** on the Associated Groups related list on an Individual or a Corporate type Loyalty Program Member record.
- From the App Launcher, find and select Loyalty Program Group Member Relationships. Click **New**.

When adding a member to a group, provide these details:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d55201e97">Field</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d55201e100">Description</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d55201e97 ">Group</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d55201e100 ">The group to which you intend to add the Individual or Corporate member.</td>

        </tr>
        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d55201e97 ">Loyalty Program Member</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d55201e100 ">The Individual or Corporate member you intend to add to a group. Ensure that the member
            and the group are part of the same loyalty program.</td>

        </tr>
        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d55201e97 ">Contribution Percentage</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d55201e100 ">The percentage of points that a member intends to transfer to the group. Members can
            contribute up to 100% of their points across all groups that they’re a part of.</td>

        </tr>
        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d55201e97 ">Member can redeem group points</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d55201e100 ">
            <p>This field is optional and not used.</p>
            <p style="margin-bottom:0;">Admins can customize your company's instance of
              Loyalty Management to use this field to indicate which members can redeem points from the
              group.</p>
          </td>

        </tr>
      </tbody>
    </table>

A member can be added to a maximum of 100 groups.

Members can view the details of the groups they’re a part of in the loyalty program site created using the Loyalty Member Portal template. On the Member Groups related list on a member's Loyalty Program Member record, the member can open their groups' records and review the group details.

- **[Give Users Access to the Group Member Name Field](https://help.salesforce.com/s/articleView?id=xcloud.loyalty_group_member_name.htm&release=264.0.0&type=5)**  
    The Member Name field on the Loyalty Program Group Member Relationship record stores the contact or account name of a group member. By default, field-level security for this field is off. To let your users view the member name on group member records, update the field-level security on a profile.