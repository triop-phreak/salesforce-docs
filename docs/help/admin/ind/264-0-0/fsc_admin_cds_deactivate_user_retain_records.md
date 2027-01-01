---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 55f032a073ff5aec9adaa41db8f54d7a9f417c256c49ed335143ccd02a4e681e
title: Deactivate a User and Retain Inactive Participant Records
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_cds_deactivate_user_retain_records.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_cds_deactivate_user_retain_records.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0ee040868d2da2047cab00e35f2a877fef7a5bffef5b59c7ba82bb0a65320352
description: Save time when you deactivate Salesforce users who have Compliant Data Sharing records without first deleting the user's associated participant or participant group member records. The setting allows you to retain the users inactive participant and participant group records.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Deactivate a User and Retain Inactive Participant Records

Save time when you deactivate Salesforce users who have Compliant Data Sharing records without first deleting the user's associated participant or participant group member records. The setting allows you to retain the users inactive participant and participant group records.

### Required Editions

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-compliant_data_sharing-264-0-0-production-enus/87611f8a-40dd-43fc-92d2-8fc79a0ab307/images/icon_important.png)

Important To maintain compliance with regulations and company policies:

- If a user leaves the team or no longer needs access to data, delete their participant record or mark it as inactive, and remove the user from participant groups.
- If a user leaves your organization, delete their participant record, remove the user from participant groups, and deactivate the user.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions in Financial Services Cloud</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Nonprofit Cloud</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Public Sector Solutions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d2161e118">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d2161e118 ">To deactivate a User and Retain Inactive Participant Records:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d2161e118 ">
              <p>Configure Compliant Data Sharing System Permission</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Use Compliant Data
                Sharing System Permission</p>
            </td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Compliant Data Sharing, and then select **General Settings**.
2. Select **Deactivate a user while retaining users' inactive participant records**.
3. Save your changes.
4. [Deactivate users](https://help.salesforce.com/s/articleView?id=platform.how_to_deactivate_users.htm&language=en_US).