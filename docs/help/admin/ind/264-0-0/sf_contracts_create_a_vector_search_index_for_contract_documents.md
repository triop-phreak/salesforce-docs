---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1ab9bacfd2f1901800a03816074aa3fcb7f16fb911fc0bc618d6a027e1c7b2ba
title: Create a Vector Search Index for Contract Documents for Manual Contract Search Set Up
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/sf_contracts_create_a_vector_search_index_for_contract_documents.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.sf_contracts_create_a_vector_search_index_for_contract_documents.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d2ccf287294500426e4d9fa9947bc973b90d4c86f3bf434d982afc9d380e2cae
description: Use the Search Index Builder to create a vector search index on Contract Document Version. This index powers AI-driven contract search using semantic matching and document filtering.
products:
  - Salesforce Contracts
  - Cross Cloud
release: "264"
---
# Create a Vector Search Index for Contract Documents for Manual Contract Search Set Up

Use the Search Index Builder to create a vector search index on Contract Document Version. This index powers AI-driven contract search using semantic matching and document filtering.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Performance</strong> editions.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d25021e69">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d25021e69 ">To create vector search index:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d25021e69 ">
              <p>Data Cloud Architect [Home Org] </p>
              <p>OR</p>
              <p>Data Cloud One [Companion Org]</p>
              <p> AND
              </p>
              <p>CLM Admin User</p>
              <p> AND </p>
              <p style="margin-bottom:0;">Contracts AI User</p>
            </td>

          </tr>
        </tbody>
      </table>

Prerequisite:[Configure Security for PDF Previews](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_manage_browser_based_previewer.htm&type=5&language=en_US)

1. In Data Cloud, click the **Search Index** tab, and click **New**.
2. Click **New**, then select **Advanced Setup**.
    
    Search Index Builder opens in a new tab.
3. Make sure the search type is set to **Vector Search**.
4. Under **Data Model Object Label**, select **Contract Document Version**, then click **Next**.
5. Click **Manage Fields**, and then select **Contract Document Version Status**.
6. Save your changes.
7. Click **Include File Attachments**, and then select **Content Document Version**.
8. Save your changes.
9. In the File Extension list, click the Delete icon for all extensions except **pdf**.
10. Click **Next**.
11. Make sure **E5 Large V2 Embedding Model** is selected for Embedding Model.
12. Click **Next**.
13. Under **Direct Fields**, expand **Contract Document Version**.
14. Drag **Contract**, **Contract Document Version Id**, and **Contract Document Version Status** into the **Selected fields** section.
15. Click **Next**.
16. Save your changes.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contracts-264-0-0-production-enus/67a4c5cc-7136-49b4-a2d3-4785cff7cec9/images/icon_note.png)

Note Contract Document Version chunk and Contract Document Version index data lake objects are created automatically. Segmented content is stored in the chunk object, and numeric relevance scores are stored in the index object.

#### See Also

- [Search Index Reference](https://help.salesforce.com/s/articleView?id=data.c360_a_search_index_reference.htm&type=5&language=en_US)