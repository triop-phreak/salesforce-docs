---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5c9fbc16e150426030d94a4091fc46e6be208099a15a2b42f75a9a868a11d332
title: Create Custom Record Types for IT Service Knowledge Articles
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/it_srvcs_knowledge_record_types.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.it_srvcs_knowledge_record_types.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f7a28f6fc2eea1d442a338427d42aa6e0f1e9aab50e232f5305f3f24c6e0c69f
description: Use record types to organize different types of knowledge articles for IT Service. Tailor each article type with a unique layout and designated fields. This optimizes content structure for various support scenarios, such as known errors, troubleshooting guides, or how-to instructions.
products:
  - Service Cloud
  - Agentforce IT Service
release: "264"
---
# Create Custom Record Types for IT Service Knowledge Articles

Use record types to organize different types of knowledge articles for IT Service. Tailor each article type with a unique layout and designated fields. This optimizes content structure for various support scenarios, such as known errors, troubleshooting guides, or how-to instructions.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with IT Service.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d84928e72">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d84928e72 ">To create record types:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d84928e72 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

For your IT Service setup, we recommend creating these record types.

- Known Errors: To document problems with root causes and workarounds
- Troubleshooting Guide: For diagnosing and resolving issues
- How-To Articles: Step-by-step instructions for completing tasks

1. In Setup, find and select **Object Manager**.
2. Find and select the **Knowledge** object.
3. Select **Record Types**.
4. Select **New**.
5. Enter Known Error as the record type label, and Known\_Error as the record type name.
6. Select **Active**.
7. Make the record type available for desired profiles based on your company's needs.
8. Select **Next**.
9. Select **Knowledge Layout** as the layout for all profiles.
10. Select **Save & New**.

Similarly, create these record type labels and names.

 
| Record Type Label | Record Type Name |
| --- | --- |
| Troubleshooting Guide | Troubleshooting\_Guide |
| How-To Articles | How\_To\_Articles |