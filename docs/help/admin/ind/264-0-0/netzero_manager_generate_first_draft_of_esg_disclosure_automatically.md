---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5a4f5c31086ba7df40b62ae8e2fcdeadd44eca9bd605b54d2effb37cb995dc50
title: Manage First Draft of ESG Disclosure
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/netzero_manager_generate_first_draft_of_esg_disclosure_automatically.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.netzero_manager_generate_first_draft_of_esg_disclosure_automatically.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 688574f817de645e85d85e5c3186d2344d35c66f7ea47be75b5d87e70188346b
description: Generate the first draft of responses for environment, social, and governance (ESG) disclosures in a Microsoft 365 Word or Google Docs document by using Einstein to Generate Draft Response Document. This feature analyzes previous years’ reports, policy documents, and Information Library to automatically generate accurate and consistent responses. ESG reporting managers can review and modify these responses as needed.
products:
  - Net Zero
release: "264"
---
# Manage First Draft of ESG Disclosure

Generate the first draft of responses for environment, social, and governance (ESG) disclosures in a Microsoft 365 Word or Google Docs document by using Einstein to Generate Draft Response Document. This feature analyzes previous years’ reports, policy documents, and Information Library to automatically generate accurate and consistent responses. ESG reporting managers can review and modify these responses as needed.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with the Net Zero Cloud Growth license or the Net Zero Cloud User add-on license and the Agentforce for Net Zero Cloud add-on license. Einstein generative AI is available in Lightning Experience. To edit Word documents, you need a Microsoft 365 license. To edit Google documents, you need a Google account</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with the Salesforce Foundations license.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">To purchase the Agentforce for Net Zero Cloud add-on, contact your Salesforce account executive</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="vertical-align:top;" id="d7782e84">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d7782e84 ">To generate disclosure and compliance reports:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d7782e84 ">Disclosure and Compliance Hub User</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d7782e84 ">To generate disclosure reports via the Salesforce Disclosure and Compliance Hub
              for Microsoft 365 Word add-in:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d7782e84 ">Disclosure and Compliance Hub plugin for Microsoft 365</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d7782e84 "> To generate disclosure reports by using the Salesforce Disclosure and
              Compliance Hub Connector add-on for Google Docs:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d7782e84 ">Disclosure and Compliance Hub plugin for Google Docs</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d7782e84 ">To author disclosure reports via generative AI:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d7782e84 ">Use Einstein to Author Disclosures</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d7782e84 ">To search for disclosures in files via generative AI:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d7782e84 ">Use Einstein Search for Disclosures</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d7782e84 ">To enable Scoring Framework and define models for scoring use cases:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d7782e84 ">Scoring Framework Admin</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d7782e84 ">To ground the information in the uploaded disclosure reports via natural
              language processing operations:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d7782e84 ">Manage Natural Language Process Results</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d7782e84 "> To generate the draft disclosure response document via generative AI:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d7782e84 ">Use Einstein to Generate Draft Response Document</td>

          </tr>
        </tbody>
      </table>

Make sure that you uploaded disclosure details to Net Zero Cloud. It can take up to 24 hours for Net Zero Cloud to extract the files’ content. See [Ground Answers by Using Uploaded Documents](https://help.salesforce.com/s/articleView?id=ind.netzero_manager_ground_answers_using_uploaded_documents.htm&release=264.0.0&type=5 "Ground the information in the uploaded disclosure reports to create comprehensive records that capture the essential fields and data. Einstein generative AI uses the information to produce accurate, relevant, and contextually appropriate outputs based on your data and use cases allowing for more personalized and trusted responses.").

Confirm that your Salesforce admin set up Einstein Generative AI for Net Zero Cloud. See [ESG Report Generation by Using Einstein Generative AI](https://help.salesforce.com/s/articleView?id=ind.netzero_setup_esg_report_generation_using_einstein_generative_ai.htm&type=5&language=en_US).

1. From the App Launcher, find and select **Disclosure and Compliance Hub**.
2. From the Disclosures and Compliance Hub menu, select **Disclosures and Compliance Hub**.
3. To view the generated report, open the disclosure record where you selected the Generate Draft Response Document from Einstein option, and click the disclosure document URL.
4. In the document, accept or reject the Einstein generated responses that are indicated with track changes.
    
    ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-net_zero_user-264-0-0-production-enus/04b063b0-1cd5-4c6e-bb8b-aa01f864c4dc/images/icon_important.png)
    
    Important This tool uses generative AI, which is known to include inaccurate or harmful responses. Before using, review the output for accuracy and safety. You assume responsibility for the output when making business decisions.
5. Save your changes.

#### See Also

- [Create a Disclosure in a Google Doc](https://help.salesforce.com/s/articleView?id=ind.netzero_manager_author_disclosures_with_google_docs.htm&release=264.0.0&type=5 "To create a disclosure report by using Google Docs, create a disclosure where the disclosure definition version authoring mode is Google Doc.")