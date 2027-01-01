---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 093297502f881c509212ff2dc441bc462b1e60b5c88898a12f742618beb95e51
title: Add Related Lists to the Case Page Layout
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_add_related_lists_to_the_case_page_layout.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_add_related_lists_to_the_case_page_layout.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 77193bb8432c1401b74f90b6dc85b94d9db69ab79f78a8143c087feecd0d34e0
description: When a complaint is submitted, a case record and the associated public complaint and case participant records are created. To track and monitor complaints, add these records as related lists to the Case page layout.
products:
  - Financial Services
release: "264"
---
# Add Related Lists to the Case Page Layout

When a complaint is submitted, a case record and the associated public complaint and case participant records are created. To track and monitor complaints, add these records as related lists to the Case page layout.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Professional, Enterprise, and Unlimited Editions where Financial Services Cloud is enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d95179e60">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d95179e60 ">To create and edit page layouts:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d95179e60 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

1. In Setup, go to Object Manager.
2. Select the **Case** object.
3. In Page Layouts, click **Case Layout**.
4. From the Case Layout menu, select **Related Lists**.
5. Drag **Public Complaint**, **Case Participant**, and **Document Checklist Items** to the related lists section of the page.
6. Save your changes.

#### See Also

- [Customize Page Layouts with the Enhanced Page Layout Editor](https://help.salesforce.com/s/articleView?id=platform.customize_layoutcustomize_pd.htm&type=5&language=en_US)