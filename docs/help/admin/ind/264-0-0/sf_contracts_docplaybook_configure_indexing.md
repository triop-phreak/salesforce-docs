---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 543479106c9bbfa706110b46d8281760054389d99f68b79c1aab2e08e50dfbdf
title: Configure Document Playbook Indexing
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/sf_contracts_docplaybook_configure_indexing.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.sf_contracts_docplaybook_configure_indexing.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 395cbbb0728a36b6b06e5dae3eb7212ec09bfe946c573442d73cc3bf54b7b58a
description: Indexing controls how the playbook content is grouped into segments in Data 360 (Data Cloud). During risk analysis, Salesforce matches each contract section against the most relevant segment. Use the index deployed by the data kit, or create a custom index.
products:
  - Salesforce Contracts
  - Cross Cloud
release: "264"
---
# Configure Document Playbook Indexing

Indexing controls how the playbook content is grouped into segments in Data 360 (Data Cloud). During risk analysis, Salesforce matches each contract section against the most relevant segment. Use the index deployed by the data kit, or create a custom index.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Performance</strong> editions.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d20062e69">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d20062e69 ">To configure Document Playbook indexing:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d20062e69 ">
              <p>Document Playbook Designer </p>
              <p style="margin-bottom:0;">AND</p>
              <p style="margin-bottom:0;"> Data Cloud Architect</p>
            </td>

          </tr>
        </tbody>
      </table>

1. On the Document Playbook Settings page, go to the Document Playbook Indexing section.
2. From Search Index, select the document playbook index deployed by the Document Playbook Data Kit.
    
    The Search Index list shows every hybrid search index in your org, including indexes deployed for other Salesforce Contracts features such as Contract Search. If you're unsure which index to select, check the deployment record in Data Kit Deployment History.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contracts-264-0-0-production-enus/67a4c5cc-7136-49b4-a2d3-4785cff7cec9/images/icon_note.png)
    
    Note To create a custom index, see [Manually Configure a Document Playbook Search Index](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_docplaybook_manual_search_index.htm&type=5&language=en_US).
3. Save your changes.

To grant designers and runtime users access to playbook records, complete [Create a Document Playbook Sharing Rule](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_docplaybook_sharing_rule.htm&release=264.0.0&type=5 "Only the owner can access a document playbook’s records. To give other users access to a playbook, create sharing rules to provide the appropriate access.").