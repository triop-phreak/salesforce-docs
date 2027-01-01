---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1dda9a3b6d8bc869eccd19a78c09e5092ea57f6cb0aa401f6735ce20f9ac5def
title: Add Participant Related Lists to Page Layouts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_cds_add_account_part_list.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_cds_add_account_part_list.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 589eb9eaa96d43825ae2c7e0e7c069c6a44ff91a2dfb22575a74f9bbecc2ae84
description: Add the corresponding participant objects related list on the page layouts for the objects and record types that you turned on compliant data sharing.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Add Participant Related Lists to Page Layouts

Add the corresponding participant objects related list on the page layouts for the objects and record types that you turned on compliant data sharing.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions in Financial Services Cloud</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Nonprofit Cloud</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Public Sector Solutions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d4539e105">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d4539e105 ">To add participant related list:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d4539e105 ">Configure Compliant Data Sharing System Permission</td>

          </tr>
        </tbody>
      </table>

1. From Setup, open **Object Manager** and select the object to which to add the participant related list, for example, **Account**.
2. Open **Page Layouts**.
3. Select the layout for the record type to use. For example, select **Account (Business) Layout.**
4. In the object palette, select **Related Lists**.
5. Drag the **Account Participants** related list from the object palette to the **Related Lists** container.
6. Click **Save** in the object palette to save the page layout changes.
7. Complete steps 1 through 6 for all of the participant objects that you use.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-compliant_data_sharing-264-0-0-production-enus/87611f8a-40dd-43fc-92d2-8fc79a0ab307/images/icon_note.png)

Note When you add a custom object participant related list to a page layout, the custom object name is the title of the related list.

#### See Also

- [Page Layouts](https://help.salesforce.com/s/articleView?id=platform.customize_layout.htm&type=5&language=en_US)