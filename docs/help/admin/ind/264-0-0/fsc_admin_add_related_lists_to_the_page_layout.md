---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 10358a238ec05bfdcaf5f4a414290280cbab3d83261eaa102358cd1e8d04f5bc
title: Add Related Lists to the Page Layout for Transaction Dispute Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_add_related_lists_to_the_page_layout.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_add_related_lists_to_the_page_layout.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 64b6e46599e990c50546d837477822699f745a647d4db87b65d7a0caf09b7220
description: When a dispute request is submitted, case, dispute, dispute items, document checklist items, and assessment records are created. To track and monitor disputes, add these records as related lists to the page layouts.
products:
  - Financial Services
release: "264"
---
# Add Related Lists to the Page Layout for Transaction Dispute Management

When a dispute request is submitted, case, dispute, dispute items, document checklist items, and assessment records are created. To track and monitor disputes, add these records as related lists to the page layouts.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d310233e69">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d310233e69 ">To create and edit page layouts:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d310233e69 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

1. In Setup, go to **Object Manager**.
2. Select the **Case** object.
3. In Page Layouts, click **Case Layout**.
4. From the Case Layout menu, select **Related Lists**.
5. Drag **Disputes**, **Assessments**, and **Document Checklist Items** to the related lists section of the page.
6. Save your changes.
7. Similarly, in the page layout for the Dispute object, add **Dispute Items** to the related lists section.
8. Similarly, in the page layout for the Dispute Item object, add **Dispute Item Merchant Alerts**, **Dispute Item Chargebacks**, **Dispute Item Arbitrations**, and **Assessments** to the related lists section.