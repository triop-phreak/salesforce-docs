---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6845537bf8f2b5c8549407cc198112278258f1868422f0fe04a64423cdde06df
title: Create a Version of a Document Clause
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/sf_contracts_create_document_clause_version.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.sf_contracts_create_document_clause_version.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d9e0a250a0c72ab7a208eaa4b4d9835d04e9ba199d1001822be7748dfc71963f
description: You can have multiple versions of a document clause to track changes over time. A draft version is created each time a change is made to an active clause . When you activate the draft version, the previous version is archived, and the changes made in the new version apply only to new contracts.
products:
  - Salesforce Contracts
  - Cross Cloud
release: "264"
---
# Create a Version of a Document Clause

You can have multiple versions of a document clause to track changes over time. A draft version is created each time a change is made to an active clause . When you activate the draft version, the previous version is archived, and the changes made in the new version apply only to new contracts.

| REQUIRED EDITIONS |
| --- |
| Available in: Lightning Experience |
| Available in: **Enterprise**, **Unlimited**, **Professional**, and **Developer** Editions |

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d36271e82">USER PERMISSIONS NEEDED</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d36271e85">&nbsp;</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="USER PERMISSIONS NEEDED" class="slds-cell-wrap" style="vertical-align:top;" headers="d36271e82 ">To create, edit, and search document clause sets and document clauses:</td>

            <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d36271e85 ">
              <p>ClauseUser </p>
              <p>OR</p>
              <p>ClauseDesignerUser </p>
              <p style="margin-bottom:0;">OR</p>
              <p style="margin-bottom:0;">ClauseDigitalExperienceUser</p>
            </td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select **Document Clause Sets**.
2. Select the clause that you want to change.
3. Click **Create New Version**.
    
    If a document clause isn't active, the Create New Version button isn't available.
4. Enter the appropriate information, for example, description, format, and content.
5. In **Tokens**, create, insert, edit, or delete tokens for the clause content.
6. Save your changes.

A draft version of the document clause is created. If you activate the new version, the previous version is archived.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contracts-264-0-0-production-enus/67a4c5cc-7136-49b4-a2d3-4785cff7cec9/images/icon_note.png)

Note After you save the clause, Salesforce populates two read-only fields. Copy the value that you need into the document template during template creation. Templates that reference a clause with Latest Clause Template Identifier automatically pick up the new active version. Templates that reference a specific version with a Clause Template Version Identifier resolve to that version, even after it’s archived. See [Tokens for Document Clauses and Document Templates](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_document_clause_and_document_templates_tokens.htm&release=264.0.0&type=5 "Placeholder and merge tokens mark values that change in clause content. Clause tokens link document templates to specific clause versions in the library.").