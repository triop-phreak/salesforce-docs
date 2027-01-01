---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: facfea02e74271db6b521ac0570ae6da13de5635cf706291f1fc49e2ba3d6359
title: Add Participant Roles for Compliant Data Sharing Enabled Objects
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_cds_add_part_roles.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_cds_add_part_roles.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7ce9ae530cd91227252bb4b0a5c9e7bad62c9d81b90c72f1597461659452beef
description: After Compliant Data Sharing is enabled for objects, create participant roles.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Add Participant Roles for Compliant Data Sharing Enabled Objects

After Compliant Data Sharing is enabled for objects, create participant roles.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions in Financial Services Cloud</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Nonprofit Cloud</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Public Sector Solutions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d2298e105">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d2298e105 ">To create participant roles:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d2298e105 ">Configure Compliant Data Sharing System Permission</td>

          </tr>
        </tbody>
      </table>

Participant Roles define the available roles and associated record access that a user can be assigned for each object enabled for Compliant Data Sharing.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-compliant_data_sharing-264-0-0-production-enus/87611f8a-40dd-43fc-92d2-8fc79a0ab307/images/icon_note.png)

Note A maximum of 10 participant roles can be active for each object enabled for Compliant Data Sharing.

1. From Setup, in the Quick Find box, enter Participant, and then select **Participant Roles**.
2. On the Participant Roles Setup page, click **New**.
3. Enter a name.
4. Select a parent object, such as **Account** or **Opportunity**.
5. Select **Active**.
6. Enter an API name or use the system default.
7. Select a default access level.
    
    ![Compliant Data Sharing New Participant Role](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-compliant_data_sharing-264-0-0-production-enus/87611f8a-40dd-43fc-92d2-8fc79a0ab307/compliant_data_sharing/images/fsc_admin_cds_participant_roles.PNG)
8. Click **Save**.

#### See Also

- [Set Org-Wide Sharing Defaults for Compliant Data Sharing](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_cds_org_wide_sharing.htm&release=264.0.0&type=5 "To get the benefits of Compliant Data Sharing, set org-wide sharing settings for supported objects to Private or Public Read-Only.")