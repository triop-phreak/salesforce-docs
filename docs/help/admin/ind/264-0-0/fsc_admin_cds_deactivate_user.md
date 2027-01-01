---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 464d9e5cac22c9bbf100bcf5efcb93db4538576a14cacb51681668c998eb6fa8
title: Remove Access to Data Granted through Compliant Data Sharing
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_cds_deactivate_user.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_cds_deactivate_user.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 56a53bb80c2cc3da9716d51cdae58485a138f7c59c1d4fa07921f879504a439e
description: A user with object participant or participant group member records can’t be deactivated until their associated records have been deleted. If you attempt to deactivate the user before deleting these records, you see an error message linking to one of the records that must be deleted.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Remove Access to Data Granted through Compliant Data Sharing

A user with object participant or participant group member records can’t be deactivated until their associated records have been deleted. If you attempt to deactivate the user before deleting these records, you see an error message linking to one of the records that must be deleted.

### Required Editions

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-compliant_data_sharing-264-0-0-production-enus/87611f8a-40dd-43fc-92d2-8fc79a0ab307/images/icon_important.png)

Important To maintain compliance with regulations and company policies:

- If a user leaves the team or no longer needs access to data delete their participant record or mark it as inactive, and remove the user from participant groups.
- If a user leaves your organization delete their participant record, remove the user from participant groups, and deactivate the user.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions in Financial Services Cloud</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Nonprofit Cloud</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Public Sector Solutions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d2995e113">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d2995e113 ">To remove access to data:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d2995e113 ">
              <p>Configure Compliant Data Sharing System Permission</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Use Compliant Data
                Sharing System Permission</p>
            </td>

          </tr>
        </tbody>
      </table>

1. Ensure that participant records are deleted before user deactivation.
    1. From Setup, in the Quick Find box, enter Compliant Data Sharing, and then select **General Settings**.
    2. Select **Delete participant records before deactivating a user**.
    3. Save your changes.
2. Freeze the user.
    1. From Setup, in the Quick Find box, enter Users, and then select **Users**.
    2. Click the name of the user to deactivate.
    3. Click **Freeze**.
    4. Proceed to Step 3 or Step 4.
3. Manually delete participant and participant group member records.
    1. Click **Edit**.
    2. Deselect **Active**.
        
        A window about deactivating a user appears:
        
        ![A window displaying information about deactivating a user.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-compliant_data_sharing-264-0-0-production-enus/87611f8a-40dd-43fc-92d2-8fc79a0ab307/compliant_data_sharing/images/fsc_deactivate_user.png)
    3. Click **OK**.
    4. Save your changes.
        
        If the user has any participant records, an error shows a link to one of the participant records.
        
        ![User page in Setup displayed when you attempt to deactivate a user who has account or record participant records.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-compliant_data_sharing-264-0-0-production-enus/87611f8a-40dd-43fc-92d2-8fc79a0ab307/compliant_data_sharing/images/fsc_cds_deactivate_user_error.png)
    5. Click **Participant**.
    6. On the participant page, click **Delete**, and click **Delete** in the confirmation window to complete the deletion.
    7. Repeat step 2 until all records are deleted and changes save without error.
4. Deactivate the user.
    1. From Setup, in the Quick Find box, enter Users, and then select **Users**.
    2. Click the name of the user to deactivate.
    3. Click **Edit**.
    4. Deselect **Active**.
    5. In the window that opens, click **OK**.
    6. Save your changes.

#### See Also

- [_Knowledge Article_: Find the Salesforce ID for a User or profile](https://help.salesforce.com/articleView?id=000312782&type=1&language=en_US)
- [_forceworkbench wiki_: Home](https://github.com/forceworkbench/forceworkbench/wiki#general)