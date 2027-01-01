---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6ee285d7c3364f6a5b6f616c9c8e23ac3cd23355e36f7673a878883c119a1faa
title: Unlock Sections in a Document
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/sf_contracts_unlock_section.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.sf_contracts_unlock_section.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 263dd6b565d7003be3590754a28068a572e23788c5bf7221dff55850edd586bd
description: Template designers and contract authors can unlock locked sections when they create templates and author contracts, respectively. However, if a template designer locks a section, contract authors, internal reviewers, and external reviewers can't unlock, edit, or delete that section. You can't unlock sections during internal or external reviews.
products:
  - Salesforce Contracts
  - Cross Cloud
release: "264"
---
# Unlock Sections in a Document

Template designers and contract authors can unlock locked sections when they create templates and author contracts, respectively. However, if a template designer locks a section, contract authors, internal reviewers, and external reviewers can't unlock, edit, or delete that section. You can't unlock sections during internal or external reviews.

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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="vertical-align:top;" id="d66754e78">USER PERMISSIONS NEEDED</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="USER PERMISSIONS NEEDED" class="slds-cell-wrap" style="vertical-align:top;" headers="d66754e78 "> To unlock a section while designing a document template:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d66754e78 ">
              <p>Microsoft 365 Word Designer</p>
              <p>AND</p>
              <p>DocGen Designer</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Clause User OR Clause Designer</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="USER PERMISSIONS NEEDED" class="slds-cell-wrap" style="vertical-align:top;" headers="d66754e78 ">To unlock a section while authoring a contract document:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d66754e78 ">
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

Unlocking is based on section ownership:

- Sections locked by a contract author can only be unlocked by the same contract author.
- Sections locked by a template designer can be unlocked by the same designer or other designers with the required permissions. For example, DocGen Designer 2 can unlock the section created by DocGen Designer 1 provided that the document template file is shared with the Microsoft 365 user ID linked to DocGen Designer 2.

1. Open a contract document or document template in the Microsoft 365 editor.
2. From the Home tab, open the Salesforce Contracts for Word add-in.
3. Click ![Three dots to unlock a locked section.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contracts-264-0-0-production-enus/67a4c5cc-7136-49b4-a2d3-4785cff7cec9/contracts/images/sf_contracts_section_lock_1.png)and then click **Edit**. Click **Edit**.
    
    To unlock a section, you can also click ![Three dots to unlock a locked section.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contracts-264-0-0-production-enus/67a4c5cc-7136-49b4-a2d3-4785cff7cec9/contracts/images/sf_contracts_section_lock_1.png), and then click **Edit Properties**. Deselect **Lock Section for Editiing** and save your changes.