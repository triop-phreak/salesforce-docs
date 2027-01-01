---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 98da2be3e8e1f091ddc6803f4d948f6e194209f00aecc81dbe92a092fcfd8f83
title: Create a Document Clause
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/sf_contracts_create_document_clause.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.sf_contracts_create_document_clause.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7b2f31148c9185b967af01112cd940ec905076d452acd601999dac69dbaa0742
description: Add a document clause to a document clause set. The first clause that you create is the main clause.
products:
  - Salesforce Contracts
  - Cross Cloud
release: "264"
---
# Create a Document Clause

Add a document clause to a document clause set. The first clause that you create is the main clause.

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
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d70168e82">USER PERMISSIONS NEEDED</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d70168e85">&nbsp;</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="USER PERMISSIONS NEEDED" class="slds-cell-wrap" style="vertical-align:top;" headers="d70168e82 ">To create, edit, and search document clause sets and document clauses:</td>

            <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d70168e85 ">
              <p>ClauseUser </p>
              <p>OR</p>
              <p>ClauseDesignerUser
              </p>
              <p style="margin-bottom:0;">OR</p>
              <p style="margin-bottom:0;">ClauseDigitalExperienceUser</p>
            </td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contracts-264-0-0-production-enus/67a4c5cc-7136-49b4-a2d3-4785cff7cec9/images/icon_note.png)

Note Clauses created using [Mark as Clause](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_mark_as_clause.htm&type=5&language=en_US) do not support merge and placeholder tokens.

1. From the App Launcher, find and select the **Document Clause Sets**.
2. Select the document set that you want to add the clause to, and click **Add Clause**.
3. Enter a name for the clause. By default, the name is the same as the document clause set name.
4. Select a **Default Language**.
5. (Optional) Enter a clause description.
6. Select the **Content Format**.
7. Enter the clause content.
8. In **Tokens**, click **+**. In the **New Token** window, select **Placeholder Token** or **Merge Token**, enter the remaining details, and click **Add**.
9. To put the token in the clause content, click **Insert**.
10. Save your changes.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contracts-264-0-0-production-enus/67a4c5cc-7136-49b4-a2d3-4785cff7cec9/images/icon_note.png)

Note After you save the clause, Salesforce populates two read-only fields. Copy the value that you need into the document template during template creation. Templates that reference a clause with Latest Clause Template Identifier automatically pick up the new active version. Templates that reference a specific version with a Clause Template Version Identifier resolve to that version, even after it’s archived. See [Tokens for Document Clauses and Document Templates](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_document_clause_and_document_templates_tokens.htm&release=264.0.0&type=5 "Placeholder and merge tokens mark values that change in clause content. Clause tokens link document templates to specific clause versions in the library.").