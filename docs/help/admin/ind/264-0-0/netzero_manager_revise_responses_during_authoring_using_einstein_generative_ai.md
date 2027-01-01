---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ce94134f1bae6b2b29371770e6d54e97f9097421c9e74845d4f01cd0f7279b9d
title: Revise Disclosure Responses During Authoring with Einstein Generative AI
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/netzero_manager_revise_responses_during_authoring_using_einstein_generative_ai.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.netzero_manager_revise_responses_during_authoring_using_einstein_generative_ai.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9d8eed3f17bdcca5a327054356c0414b63f8e89241b56dafeea41f95cb1e9627
description: Summarize, elaborate, or rephrase disclosure responses by using Einstein generative AI. Revising disclosure responses not only improves process efficiency but also shows your company's commitment to environmental, social, and governance practices. To enhance the credibility and transparency of the responses, revise the answers during the disclosure creation process.
products:
  - Net Zero
release: "264"
---
# Revise Disclosure Responses During Authoring with Einstein Generative AI

Summarize, elaborate, or rephrase disclosure responses by using Einstein generative AI. Revising disclosure responses not only improves process efficiency but also shows your company's commitment to environmental, social, and governance practices. To enhance the credibility and transparency of the responses, revise the answers during the disclosure creation process.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with the Net Zero Cloud Growth license or the Net Zero Cloud User add-on license and the Agentforce for Net Zero Cloud add-on license. Einstein generative AI is available in Lightning Experience. To edit Word documents, you need a Microsoft 365 license. To edit Google documents, you need a Google account</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with the Salesforce Foundations license.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">To purchase the Agentforce for Net Zero Cloud add-on, contact your Salesforce account executive</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="vertical-align:top;" id="d10589e84">User Permissions</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d10589e84 ">To generate disclosure and compliance reports:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d10589e84 ">Disclosure and Compliance Hub User </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d10589e84 ">To generate disclosure reports by using the Salesforce Disclosure and
              Compliance Hub for Microsoft 365 Word add-in:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d10589e84 ">Disclosure and Compliance Hub plugin for Microsoft 365</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d10589e84 "> To generate disclosure reports by using the Salesforce Disclosure and
              Compliance Hub Connector add-on for Google Docs:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d10589e84 ">Disclosure and Compliance Hub plugin for Google Docs</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d10589e84 ">To analyze and improve disclosure responses by using generative AI:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d10589e84 ">Use Einstein to Analyze Disclosure Response</td>

          </tr>
        </tbody>
      </table>

Confirm that your Salesforce admin set up Einstein generative AI for Net Zero Cloud. See [ESG Report Generation by Using Einstein Generative AI](https://help.salesforce.com/s/articleView?id=ind.netzero_setup_esg_report_generation_using_einstein_generative_ai.htm&type=5&language=en_US).

1. From the App Launcher, find and select **Disclosure and Compliance Hub**.
2. From the Disclosures and Compliance Hub menu, select **Disclosures and Compliance Hub**.
3. In the In Progress section, for a disclosure, click **Launch External Document**.
    
    ![To revise disclosure responses, open the disclosure document from the In Progress section in Disclosures and Compliance Hub.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-net_zero_user-264-0-0-production-enus/04b063b0-1cd5-4c6e-bb8b-aa01f864c4dc/net_zero_user/images/nzc_disclosure_compliance_hub.png)
4. On the document Home tab, select **Salesforce Disclosure and Compliance Hub for Microsoft 365 Word** or the **Disclosure and Compliance Hub Connector** for Google Docs.
5. To revise specific text in the document, select the text, and from the available actions in the add-in, select **Revise Selected Text**.
6. To revise the response for a question, select the question on the add-in Document tab, and from the question’s actions menu, select **Revise Response**.
7. To revise the response for a question, go to the question details in the add-in, and from the available actions, select **Revise Text**.
    
    ![To revise the response for a question, go to the question details in the add-in, and select Revise Text from the available actions.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-net_zero_user-264-0-0-production-enus/04b063b0-1cd5-4c6e-bb8b-aa01f864c4dc/net_zero_user/images/nzc_disclosure_revise_responses.png)
8. Click **Revise**, and select one of these actions.
    
    |  |  |
    | --- | --- |
    | Formalize | Rephrases the text so that the style of writing is formal. |
    | Condense | Reduces the length of the content without losing its essential meaning or key points. |
    | Summarize | Provides a brief overview of the main points or ideas in the text. |
    | Casualize | Rephrases the text so that the style of writing is relaxed, informal, and conversational. |
    | Expand | Elaborates the content by adding more details. |
    | Create Title | Generates a concise title that summarizes the main idea or key point of the text. |
    | Paraphrase | Rephrases the text by using different words and structures without losing the original meaning. |
    | List | Organizes the content as a list of items to make sure that the information is clear, concise, and in an easy-to-read format. |
    
    You can add more actions by using the Prompt Builder.
    
    See Create a Custom ESG Revise Response Prompt Template in [ESG Report Generation with Einstein Generative AI](https://help.salesforce.com/s/articleView?id=ind.netzero_setup_esg_report_generation_using_einstein_generative_ai.htm&type=5&language=en_US).
    
    ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-net_zero_user-264-0-0-production-enus/04b063b0-1cd5-4c6e-bb8b-aa01f864c4dc/images/icon_important.png)
    
    Important This tool uses generative AI, which is known to include inaccurate or harmful responses. Before you use the tool, review the output for accuracy and safety. You assume the responsibility for the output when you make business decisions.
9. To further modify the response, click **Revise**, and select an action.
10. To use the revised response, click **Copy Response**, and paste the answers to the Word document.

#### See Also

- [Author Disclosures by Using Microsoft 365 Word](https://help.salesforce.com/s/articleView?id=ind.netzero_manager_disclosure_authoring_by_using_microsoft_365_word.htm&release=264.0.0&type=5 "Author disclosure reports directly in Microsoft 365 Word by using the Salesforce Disclosure and Compliance Hub for Microsoft 365 Word add-in. You can access data in Salesforce while authoring a disclosure.")
- [Author Disclosures by Using Google Docs](https://help.salesforce.com/s/articleView?id=ind.netzero_manager_author_disclosures_with_google_docs.htm&release=264.0.0&type=5 "Author disclosure reports directly in Google Docs by using the Salesforce Disclosure and Compliance Hub Connector add-on. You can access data in Salesforce while authoring a disclosure.")