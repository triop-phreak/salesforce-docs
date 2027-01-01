---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 09ba39fb3258ea2cdc5e1cfdc163fc6b982829781833977ceeda17b081b19f33
title: Add Files in the Related List for a TPM Promotion
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/cg_task_admin_addfiles_relatedlist_tpmpromotion.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.cg_task_admin_addfiles_relatedlist_tpmpromotion.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c5777c1ec00a44e7e56855f220c1b6e754a01bb84dd203ff15dc7dc95d1f4819
description: The promotion transfer process transfers any Salesforce files linked in the TPM promotion to the retail promotion. Similar to a TPM promotion, the system creates a link to the content file in the RE promotion.
products:
  - Consumer Goods
release: "264"
---
# Add Files in the Related List for a TPM Promotion

The promotion transfer process transfers any Salesforce files linked in the TPM promotion to the retail promotion. Similar to a TPM promotion, the system creates a link to the content file in the RE promotion.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions that have Consumer Goods Cloud enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d68266e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d68266e63 ">To view the files in the promotion’s related list:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d68266e63 ">CGCloud Business Admin</td>

          </tr>
        </tbody>
      </table>

1. From Setup, select **Edit Page**.
2. Drag the **Related List - Single** component to the Add Component(s) Here section.
3. Select the component, and select **Files** as a value for the Related List dropdown.
4. Save your changes.

You can add files to the TPM promotion’s related list. During the promotion transfer, the system transfers the files to the RE promotion.