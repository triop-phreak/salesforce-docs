---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e1d0b7d5af1a21a23526e90c4a8cfa4ee03196c175a008d3de1d281163f8e206
title: Create Interaction Participants
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_eac_create_ips_automatically.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_eac_create_ips_automatically.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 436c7b0f05d2513a430dbb438f9463f17816dcd0eb2da895b66755714ce2c0d4
description: Enable the Create Interaction Participants Automatically setting, and assign a default participant role to create interaction participants automatically after an interaction sync. Interaction participants are created for meeting attendees who are Salesforce users, excluding the attendee who is the meeting owner.
products:
  - Financial Services
release: "264"
---
# Create Interaction Participants

Enable the Create Interaction Participants Automatically setting, and assign a default participant role to create interaction participants automatically after an interaction sync. Interaction participants are created for meeting attendees who are Salesforce users, excluding the attendee who is the meeting owner.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions where <span>Financial Services Cloud</span> and Einstein Activity Capture are enabled.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d193375e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d193375e66 ">To create interaction participants automatically: </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d193375e66 ">
              <p>Financial Services Cloud Extension OR FSC Sales</p>
              <p>AND</p>
              <p>Einstein Activity
                Capture for <span>Financial Services Cloud</span></p>
              <p>AND</p>
              <p style="margin-bottom:0;">Customize Application</p>
            </td>

          </tr>
        </tbody>
      </table>

Before you can view and enable the Create Interaction Participants Automatically setting:

- Ensure that you’ve enabled the Einstein Activity Capture for Financial Services Cloud.
- Ensure that Compliant Data Sharing is enabled for the Interaction object.

1. From Setup, in the Quick Find box, enter Interaction Summary.
2. Under Financial Services, select **Interaction Summary Settings**.
3. Enable **Create Interaction Participants Automatically**.
4. To assign a default participant role, select one of the default participant roles, and click **Assign**.
    
    - If you don’t see any participant roles listed, click **Add Roles** to create a participant role with required access permissions for the Interaction object. [Learn how to create a participant role for Complaint Data Sharing Enabled Objects](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_cds_add_part_roles.htm&type=5&language=en_US).
    - When enabling or disabling the Create Interaction Participants Automatically setting, if you can’t select a default participant role because it’s disabled, delete the role from the Developer console, then refresh the Interaction Summary Settings page.
    
    After you enable Create Interaction Participants Automatically, the interaction participant records are automatically created asynchronously after an interaction sync.