---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a02986469fbca658c7e7f37edf5afe623fe8574c950084282a2e06cb9e0af265
title: Share Records Using Compliant Data Sharing
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_cds_add_part_to_record.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_cds_add_part_to_record.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8399dc5966e4179278d3e3108f81144a4b766143c9a8231bebe108cede85d6a0
description: Share records with Compliant Data Sharing in Experience Cloud or in Salesforce CRM for orgs with strict sharing policies. Record owners and non-owner participants who were given edit access through Compliant Data Sharing can assign participants to that record.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Share Records Using Compliant Data Sharing

Share records with Compliant Data Sharing in Experience Cloud or in Salesforce CRM for orgs with strict sharing policies. Record owners and non-owner participants who were given edit access through Compliant Data Sharing can assign participants to that record.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions in Financial Services Cloud</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Nonprofit Cloud</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Public Sector Solutions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d4193e102">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d4193e102 ">To create participant groups:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d4193e102 ">Configure Compliant Data Sharing System Permission</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d4193e102 ">To share records using Compliant Data Sharing:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d4193e102 ">
              <p>Use Compliant Data Sharing System Permission</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Be the owner of the record OR
                have edit access on the record through CDS</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d4193e102 ">To have a record shared with you using Compliant Data Sharing:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d4193e102 ">Use Compliant Data Sharing system permission</td>

          </tr>
        </tbody>
      </table>

1. Go to the record that you want to share.
2. In the record’s Participants related list, click **New**.
3. In Participant, search for and select the user or the group that you want to share the record with.
4. Search for and select a participant role.
5. Select **Active** or **Participant Active**.
6. To add context about the participant, enter your comments.
7. Save your changes.

#### See Also

- [Add Participant Related Lists to Page Layouts](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_cds_add_account_part_list.htm&release=264.0.0&type=5 "Add the corresponding participant objects related list on the page layouts for the objects and record types that you turned on compliant data sharing.")
- [Configure Page Layouts for Compliant Data Sharing](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_cds_configure_page_layouts.htm&release=264.0.0&type=5 "Add related lists that display object participants to page layouts.")