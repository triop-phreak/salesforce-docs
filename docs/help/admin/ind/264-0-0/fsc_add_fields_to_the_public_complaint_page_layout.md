---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bbd3d1ad3375a5cb21499ef358e27a7d5d46d51480467d0f572cdaa88d1d1d96
title: Add Fields to the Public Complaint Page Layout
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_add_fields_to_the_public_complaint_page_layout.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_add_fields_to_the_public_complaint_page_layout.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5048d60ef2798c5bf8a3ca1f38e4c22d0a3874d943491c6552c7e7a59e0b7364
description: Add the fields that are required for complaint intake.
products:
  - Financial Services
release: "264"
---
# Add Fields to the Public Complaint Page Layout

Add the fields that are required for complaint intake.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Professional, Enterprise, and Unlimited Editions where Financial Services Cloud is enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d194342e60">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d194342e60 ">To create and edit page layouts:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d194342e60 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

1. In Setup, go to Object Manager.
2. In the Quick Find box, search for Public Complaint, and then select **Public Complaint**.
3. In the Page Layouts section, click **Public Complaint Layout**.
4. From the Public Complaint Layout menu, select **Fields**.
5. Drag **Product Type**, **Received Date**, **Is Complainant Authorized**, **Source Type**, **Escalation Cause**, **Include In Regulatory Report**, **Cause Type**, **Cause Subtype**, and **Compensation Amount** to the public complaint details section.
6. Save your changes.

#### See Also

- [Customize Page Layouts with the Enhanced Page Layout Editor](https://help.salesforce.com/s/articleView?id=platform.customize_layoutcustomize_pd.htm&type=5&language=en_US)