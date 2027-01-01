---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 691cf38d1d0aa3a143f2b93c3ea71da0128af03a5b7b61d937ffc014293a1b8c
title: Search for Answers With Einstein Generative AI
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/netzero_manager_search_answers_by_using_einstein_generative_ai.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.netzero_manager_search_answers_by_using_einstein_generative_ai.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e3576f7e70990a1cdda3ed7760670fe0aac64b8ef72e2b45e923580be7abafab
description: Use the Einstein generative AI capabilities of the Salesforce Disclosure and Compliance Hub for Microsoft 365 Word add-in or the Salesforce Disclosure and Compliance Hub for Google Docs add-in to search for disclosures.
products:
  - Net Zero
release: "264"
---
# Search for Answers With Einstein Generative AI

Use the Einstein generative AI capabilities of the Salesforce Disclosure and Compliance Hub for Microsoft 365 Word add-in or the Salesforce Disclosure and Compliance Hub for Google Docs add-in to search for disclosures.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with the Net Zero Cloud Growth license or the Net Zero Cloud User add-on license and the Agentforce for Net Zero Cloud add-on license. Einstein generative AI is available in Lightning Experience. To edit Word documents, you need a Microsoft 365 license. To edit Google documents, you need a Google account</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with the Salesforce Foundations license.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">To purchase the Agentforce for Net Zero Cloud add-on, contact your Salesforce account executive</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="vertical-align:top;" id="d7125e84">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d7125e84 ">To generate disclosure and compliance reports:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d7125e84 ">Disclosure and Compliance Hub User</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d7125e84 ">To generate disclosure reports by using the Salesforce Disclosure and
              Compliance Hub for Microsoft 365 Word add-in:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d7125e84 ">Disclosure and Compliance Hub plugin for Microsoft 365</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d7125e84 "> To generate disclosure reports by using the Salesforce Disclosure and
              Compliance Hub Connector add-on for Google Docs:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d7125e84 ">Disclosure and Compliance Hub plugin for Google Docs</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d7125e84 ">To author disclosure reports using generative AI:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d7125e84 ">Use Einstein to Author Disclosures</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d7125e84 ">To search for disclosures in files using generative AI:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d7125e84 ">Use Einstein Search for Disclosures</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d7125e84 ">To enable Scoring Framework and define models for scoring use cases:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d7125e84 ">Scoring Framework Admin</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d7125e84 ">To ground the information in the uploaded disclosure reports by using natural
              language processing operations:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d7125e84 ">Manage Natural Language Process Results</td>

          </tr>
        </tbody>
      </table>

Ensure that you uploaded disclosure details to Net Zero Cloud. It can take up to 24 hours for Net Zero Cloud to extract the files' content. See [Ground Answers by Using Uploaded Documents](https://help.salesforce.com/s/articleView?id=ind.netzero_manager_ground_answers_using_uploaded_documents.htm&release=264.0.0&type=5 "Ground the information in the uploaded disclosure reports to create comprehensive records that capture the essential fields and data. Einstein generative AI uses the information to produce accurate, relevant, and contextually appropriate outputs based on your data and use cases allowing for more personalized and trusted responses.").

Confirm that your Salesforce admin set up Einstein Generative AI for Net Zero Cloud. See [ESG Report Generation by Using Einstein Generative AI](https://help.salesforce.com/s/articleView?id=ind.netzero_setup_esg_report_generation_using_einstein_generative_ai.htm&type=5&language=en_US).

1. From the App Launcher, find and select **Disclosure and Compliance Hub**.
2. From the Disclosures and Compliance Hub menu, select **Disclosures and Compliance Hub**.
3. In the In Progress section, for a disclosure, click **Launch External Document**.
    
    ![The In Progress section in Disclosures and Compliance Hub](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-net_zero_user-264-0-0-production-enus/04b063b0-1cd5-4c6e-bb8b-aa01f864c4dc/net_zero_user/images/nzc_disclosure_compliance_hub.png)
4. On the document Home tab, select **Salesforce Disclosure and Compliance Hub for Microsoft 365 Word** or the **Disclosure and Compliance Hub Connector for Google Docs**.
5. Complete one of these actions.
    - To manually search for the question, from the available actions in the add-in,click **Ask Einstein**, and then enter your question to search for an answer.
    - To search for an answer for a question, select the question in the add-in and from the question actions menu, click **Ask Einstein**.
6. Search for terms or questions, and then copy the answers to the Word document as needed.
    
    The results are specific to the disclosure document (past reports or financial statements) that you uploaded. You can view the source of information from which Einstein obtained answers.
    
    ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-net_zero_user-264-0-0-production-enus/04b063b0-1cd5-4c6e-bb8b-aa01f864c4dc/images/icon_important.png)
    
    Important This tool uses generative AI, which is known to include inaccurate or harmful responses. Before using, review the output for accuracy and safety. You assume responsibility for the output when making business decisions.

#### See Also

- [Author Disclosures by Using Microsoft 365 Word](https://help.salesforce.com/s/articleView?id=ind.netzero_manager_disclosure_authoring_by_using_microsoft_365_word.htm&type=5&language=en_US)
- [Author Disclosures by Using Google Docs](https://help.salesforce.com/s/articleView?id=ind.netzero_manager_author_disclosures_with_google_docs.htm&release=264.0.0&type=5 "Author disclosure reports directly in Google Docs by using the Salesforce Disclosure and Compliance Hub Connector add-on. You can access data in Salesforce while authoring a disclosure.")