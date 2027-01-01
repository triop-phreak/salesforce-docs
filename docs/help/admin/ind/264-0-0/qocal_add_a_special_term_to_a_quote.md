---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d41d53124acea209bcd2b9567b4f09791916ebb1e7bb6891175ee00f0908d844
title: Add a Special Term to a Quote
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/qocal_add_a_special_term_to_a_quote.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.qocal_add_a_special_term_to_a_quote.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6dd069aa6107d0edb71239db3b7b336fb986b7af188e958fd1d7982a1754c68d
description: Search the Document Clause Library and insert an active clause as a quote special term. Resolve any placeholder tokens, then save so that the term stays relevant to your quote.
products:
  - Revenue Cloud
release: "264"
---
# Add a Special Term to a Quote

Search the Document Clause Library and insert an active clause as a quote special term. Resolve any placeholder tokens, then save so that the term stays relevant to your quote.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of Revenue Cloud where Transaction Management is enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d47547e69">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d47547e69 ">To create, edit, and search document clause sets and document clauses:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d47547e69 ">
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

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_note.png)

Note

- You can add active document clauses with placeholder tokens or no tokens only.
- You can't add the same document clause more than one time as a special term on the same quote.
- To add the quote special terms on your quote, see [Customize Related Lists](https://help.salesforce.com/s/articleView?id=platform.customizing_related_lists.htm&type=5&language=en_US).

1. On the quote, go to the Quote Special Terms related list.
2. Click **Add**.
3. In the Search Terms from Clause Library window, filter by clause set, clause, or category, and select a document clause.
4. Review Language, Category, and Clause Type.
5. Click **Insert**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_note.png)
    
    Note While adding a clause to a quote with rich text, the number of characters, including default values and HTML tags, can't exceed 131,000 characters.
6. If the term includes placeholder tokens, enter values in the token panel, and then click **Apply**.
7. Save your changes.

After all placeholders are resolved, you can edit the term content on the quote. After special terms are on the quote, you can generate a quote document that includes those terms. To carry out document generation, create a document template with repeating tokens and map these repeating tokens to Quote Special Terms by using [Context Definition & mappings](https://help.salesforce.com/s/articleView?id=ind.sf_docgen_con_service_docgen_one.htm&type=5&language=en_US). The [Core Omniscript](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_document_generation_with_omniscript.htm&type=5&language=en_US) is available for document generation.

See Also

_Salesforce Help_: [Create a Document Clause](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_create_document_clause.htm&type=5&language=en_US)

_Salesforce Help_: [Example: Generating a Proposal from a Quote by Using Context Service](https://help.salesforce.com/s/articleView?id=ind.sf_docgen_con_service_usecase_two.htm&type=5&language=en_US)