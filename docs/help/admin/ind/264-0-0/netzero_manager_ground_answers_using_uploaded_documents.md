---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c81a80132d4c60d11f6ec955e9e45b3304db47beae53414d7092b3b1853d1e63
title: Use Uploaded Documents to Ground Answers
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/netzero_manager_ground_answers_using_uploaded_documents.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.netzero_manager_ground_answers_using_uploaded_documents.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a30c596ef484d81a1a95f5f7422a8668bc78ebbca85a72b466df4adfc3c0c3ee
description: Ground the information in the uploaded disclosure reports to create comprehensive records that capture the essential fields and data. Einstein generative AI uses the information to produce accurate, relevant, and contextually appropriate outputs based on your data and use cases allowing for more personalized and trusted responses.
products:
  - Net Zero
release: "264"
---
# Use Uploaded Documents to Ground Answers

Ground the information in the uploaded disclosure reports to create comprehensive records that capture the essential fields and data. Einstein generative AI uses the information to produce accurate, relevant, and contextually appropriate outputs based on your data and use cases allowing for more personalized and trusted responses.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with the Net Zero Cloud Growth license or the Net Zero Cloud User add-on license and the Agentforce for Net Zero Cloud add-on license. Einstein generative AI is available in Lightning Experience.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with the Salesforce Foundations license.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">To purchase the Agentforce for Net Zero Cloud add-on, contact your Salesforce account executive</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="vertical-align:top;" id="d29911e84">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d29911e84 ">To generate disclosure and compliance reports:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d29911e84 ">Disclosure and Compliance Hub User</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d29911e84 ">To search for disclosures in files using generative AI:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d29911e84 ">Use Einstein Search for Disclosures</td>

          </tr>
        </tbody>
      </table>

Confirm that your Salesforce admin set up Einstein Generative AI for Net Zero Cloud. See [ESG Report Generation by Using Einstein Generative AI](https://help.salesforce.com/s/articleView?id=ind.netzero_setup_esg_report_generation_using_einstein_generative_ai.htm&language=en_US).

1. From the App Launcher, find and select **Disclosure and Compliance Hub**.
2. From the Disclosures and Compliance Hub menu, select **Disclosures and Compliance Hub**.
3. In the Searchable Reference Documents section, click **Upload File**.
    
    ![Upload documents from Searchable Reference Documents](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-net_zero_user-264-0-0-production-enus/04b063b0-1cd5-4c6e-bb8b-aa01f864c4dc/net_zero_user/images/nzc_disclosure_compliance_hub_upload_doc.png)
4. Select a valid disclosure document (past reports or financial statements) and upload the file.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-net_zero_user-264-0-0-production-enus/04b063b0-1cd5-4c6e-bb8b-aa01f864c4dc/images/icon_note.png)
    
    Note If you’re directly creating the Searchable Reference Document record, ensure that you upload the file into Salesforce Files before you create the record.

Net Zero Cloud extracts the disclosure information from the uploaded files and the search engine breaks up the searchable content into smaller pieces, called tokens. It stores the tokens in a search index. Indexing content helps the search engine quickly find relevant results when you search. After you upload the files, it can take up to 24 hours for Net Zero Cloud to extract the content from the files.