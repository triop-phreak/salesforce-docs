---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c96aaaf2117d099e91f79114789817a4c961f599f7f667f44d2f35160df9c28f
title: Analyze the Answers with Einstein Generative AI
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/netzero_manager_analyze_answers_using_einstein_generative_ai.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.netzero_manager_analyze_answers_using_einstein_generative_ai.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cddd8c8180e531be9ce5d96801bdd85dff90e0727edaa9b6c1386b70292585fc
description: Improve environment, social, and governance (ESG) report accuracy by using the generative AI capabilities of the Salesforce Disclosure and Compliance Hub for Microsoft 365 Word Word add-in or the Salesforce Disclosure and Compliance Hub Connector add-on. Generative AI compares the question, guidance for the question, and the response to identify distinct guidelines to evaluate the response. It then compares the answer with the identified guidelines to evaluate the response. Generative AI identifies the shortcomings and provides feedback on how to improve the response. To evaluate the validity and correctness of a response, an accuracy percentage score is shown by considering criteria such as the completeness of the answer and the syntax.
products:
  - Net Zero
release: "264"
---
# Analyze the Answers with Einstein Generative AI

Improve environment, social, and governance (ESG) report accuracy by using the generative AI capabilities of the Salesforce Disclosure and Compliance Hub for Microsoft 365 Word Word add-in or the Salesforce Disclosure and Compliance Hub Connector add-on. Generative AI compares the question, guidance for the question, and the response to identify distinct guidelines to evaluate the response. It then compares the answer with the identified guidelines to evaluate the response. Generative AI identifies the shortcomings and provides feedback on how to improve the response. To evaluate the validity and correctness of a response, an accuracy percentage score is shown by considering criteria such as the completeness of the answer and the syntax.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with the Net Zero Cloud Growth license or the Net Zero Cloud User add-on license and the Agentforce for Net Zero Cloud add-on license. Einstein generative AI is available in Lightning Experience. To edit Word documents, you need a Microsoft 365 license. To edit Google documents, you need a Google account</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with the Salesforce Foundations license.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">To purchase the Agentforce for Net Zero Cloud add-on, contact your Salesforce account executive</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="vertical-align:top;" id="d41396e84">User Permissions</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d41396e84 ">To generate disclosure reports with the Salesforce Disclosure and Compliance
              Hub for Microsoft 365 Word add-in:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d41396e84 ">Disclosure and Compliance Hub plugin for Microsoft 365</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d41396e84 "> To generate disclosure reports by using the Salesforce Disclosure and
              Compliance Hub Connector add-on for Google Docs:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d41396e84 ">Disclosure and Compliance Hub plugin for Google Docs</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d41396e84 ">To check for disclosure accuracy using generative AI:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d41396e84 ">Use Einstein to Check Response Accuracy </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d41396e84 ">To manage prompt templates using Prompt Builder and run them using generative
              AI features:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d41396e84 ">Prompt Template Manager</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d41396e84 ">To run prompt templates using generative AI features:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d41396e84 ">Prompt Template User</td>

          </tr>
        </tbody>
      </table>

Ensure that you added guidance for the active assessment question version. See [Create Disclosure Questions and Guidance](https://help.salesforce.com/s/articleView?id=ind.netzero_manager_design_document_templates_microsoft_365_word.htm&release=264.0.0&type=5 "Use Discovery Framework to create, import, and export disclosure questions. Then, use the questions to generate a document template in Microsoft 365 Word. Use the guidance from an active assessment question version when you check for the guidance in the disclosure document.").

Confirm that your Salesforce admin set up Einstein Generative AI for Net Zero Cloud. See [ESG Report Generation by Using Einstein Generative AI](https://help.salesforce.com/s/articleView?id=ind.netzero_setup_esg_report_generation_using_einstein_generative_ai.htm&language=en_US).

To use Prompt Builder for disclosure authoring, make sure you have the Prompt Template User permission set license.

1. From the App Launcher, find and select **Disclosure and Compliance Hub**.
2. From the Disclosures and Compliance Hub menu, select **Disclosures and Compliance Hub**.
3. In the In Progress section, for a disclosure, click **Launch External Document**.
    
    ![To analyze responses, open the disclosure document from the In Progress section in Disclosures and Compliance Hub.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-net_zero_user-264-0-0-production-enus/04b063b0-1cd5-4c6e-bb8b-aa01f864c4dc/net_zero_user/images/nzc_disclosure_compliance_hub.png)
4. On the document Home tab, select **Salesforce Disclosure and Compliance Hub for Microsoft 365 Word** or the Disclosure and Compliance Hub Connector for Google Docs.
5. Select the question on the add-in Document tab, and from the question’s actions menu, select **Analyze Response**.
6. In the question details in the add-in, and from the available actions, select **Analyze Response**.
    
    ![To check response accuracy, go to the question details in the add-in, and select Analyze Response from the available actions.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-net_zero_user-264-0-0-production-enus/04b063b0-1cd5-4c6e-bb8b-aa01f864c4dc/net_zero_user/images/nzc_disclosure_accuracy.png)
    
    Generative AI compares the question, guidance for the question, and the response to evaluate the response and provides feedback on how to improve the response.