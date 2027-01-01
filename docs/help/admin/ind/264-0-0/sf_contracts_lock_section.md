---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6d1de837c5946593f8d6f8f3a25e8af27bb72cd8f5cdd00a7822fee668a9b9b3
title: Lock Sections Within a Document
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/sf_contracts_lock_section.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.sf_contracts_lock_section.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2c365d3d1daa2f00c9219a2852ecbcf3ef3bb9b592d5aacda17c53b8f998dd63
description: Template designers and contract authors can lock sections when they design the template and author the contract, respectively. Use the section lock feature to prevent unintended users from editing and deleting sections and their associated content, such as marked clauses and standard clauses. When an external or internal review is in progress, you can’t lock sections within that document.
products:
  - Salesforce Contracts
  - Cross Cloud
release: "264"
---
# Lock Sections Within a Document

Template designers and contract authors can lock sections when they design the template and author the contract, respectively. Use the section lock feature to prevent unintended users from editing and deleting sections and their associated content, such as marked clauses and standard clauses. When an external or internal review is in progress, you can’t lock sections within that document.

Before you begin: Template designers and contract authors need specific permissions for section access control. Your admin can assign these permissions through a permission set. See [Configure Section Access Control Permissions in Salesforce Contracts](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_section_control.htm&release=264.0.0&type=5 "The admin sets up and assigns the required permissions for template designers and contract authors to use section access control during internal reviews.").

| REQUIRED EDITIONS |
| --- |
| Available in: Lightning Experience |
| Available in: **Professional**, **Enterprise**, **Unlimited**, and **Developer** Editions |

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="vertical-align:top;" id="d59751e89">USER PERMISSIONS NEEDED</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="USER PERMISSIONS NEEDED" class="slds-cell-wrap" style="vertical-align:top;" headers="d59751e89 "> To lock a section while designing a document template:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d59751e89 ">
              <p>Microsoft 365 Word Designer</p>
              <p>AND</p>
              <p>DocGen Designer</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Clause User OR Clause Designer</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="USER PERMISSIONS NEEDED" class="slds-cell-wrap" style="vertical-align:top;" headers="d59751e89 ">To lock a section while authoring a contract document:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d59751e89 ">
              <p>Microsoft 365 Word Designer</p>
              <p>AND</p>
              <p>CLM Admin OR CLM Runtime User</p>
              <p>AND</p>
              <p>DocGen Designer</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Clause User OR Clause Designer</p>
            </td>

          </tr>
        </tbody>
      </table>

For example, in a product sales contract, you can lock the warranty section to make sure that the terms and conditions of the warranty remain unchanged. Locking makes sure that specific sections of your contract remain unchanged, even when multiple parties are involved in the drafting, reviewing, and redlining of the contract. The document generated from a template that has locked sections automatically inherits the lock at the document level.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contracts-264-0-0-production-enus/67a4c5cc-7136-49b4-a2d3-4785cff7cec9/images/icon_note.png)

Note Contract authors, internal reviewers, and external reviewers can’t edit or delete sections locked by template designers. However, contract authors who also have docgen designer permissions can unlock and edit sections that are locked for their profile during authoring flows, even when section-level access controls restrict those sections for the author’s base profile.

1. Open a contract document or document template in the Microsoft 365 editor.
2. From the **Home** tab, open the **Salesforce Contracts for Word** add-in.
3. To lock a section, click ![Three dots to lock a section.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contracts-264-0-0-production-enus/67a4c5cc-7136-49b4-a2d3-4785cff7cec9/contracts/images/sf_contracts_section_lock_1.png)and then click **Edit Properties**.
4. Select **Lock Section for Editing**.
5. Select the profiles that you want to provide edit access from **Available** and move them **Selected**.
    
    ![To prevent editing, you can lock this section.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contracts-264-0-0-production-enus/67a4c5cc-7136-49b4-a2d3-4785cff7cec9/contracts/images/ms_addin/sf_contracts_new_section_profile_selection.jpg)
6. Save your changes.
    
    When a section is locked, a lock symbol ![Lock symbol](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contracts-264-0-0-production-enus/67a4c5cc-7136-49b4-a2d3-4785cff7cec9/contracts/images/sf_contracts_section_lock_2.png) appears next to the section.