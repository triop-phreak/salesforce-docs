---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cff3dd335b4d1e78790f820c2713c2b93c024a6771a0769aa8da1487852ac7d4
title: Save Disclosure Responses to Assessment Framework
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/netzero_manager_save_disclosure_responses_assessment_framework.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.netzero_manager_save_disclosure_responses_assessment_framework.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 65cdfa759e636a99458bb89e56d0911a4f3331d4161f4baf7f7b298113a3a8d0
description: To maintain a single source of truth for environmental, social, and governance (ESG) disclosure questions and responses year over year save the responses from the Microsoft 365 Word or Google Docs document to the Assessment Framework. You can later modify the tone or include additional information based on the framework requirements, reducing redundancy in the Information Library.
products:
  - Net Zero
release: "264"
---
# Save Disclosure Responses to Assessment Framework

To maintain a single source of truth for environmental, social, and governance (ESG) disclosure questions and responses year over year save the responses from the Microsoft 365 Word or Google Docs document to the Assessment Framework. You can later modify the tone or include additional information based on the framework requirements, reducing redundancy in the Information Library.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with the Net Zero Cloud Growth license or the Net Zero Cloud User add-on license and the Agentforce for Net Zero Cloud add-on license. Einstein generative AI is available in Lightning Experience. To edit Word documents, you need a Microsoft 365 license. To edit Google documents, you need a Google account</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with the Salesforce Foundations license.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">To purchase the Agentforce for Net Zero Cloud add-on, contact your Salesforce account executive</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="vertical-align:top;" id="d35101e84">User Permissions</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d35101e84 ">To generate disclosure and compliance reports:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d35101e84 ">Disclosure and Compliance Hub User </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d35101e84 ">To generate disclosure reports by using the Salesforce Disclosure and
              Compliance Hub for Microsoft 365 Word add-in:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d35101e84 ">Disclosure and Compliance Hub plugin for Microsoft 365</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d35101e84 "> To generate disclosure reports by using the Salesforce Disclosure and
              Compliance Hub Connector add-on for Google Docs:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d35101e84 ">Disclosure and Compliance Hub plugin for Google Docs</td>

          </tr>
        </tbody>
      </table>

Confirm that your Salesforce admin set up Einstein generative AI for Net Zero Cloud. See [ESG Report Generation by Using Einstein Generative AI](https://help.salesforce.com/s/articleView?id=ind.netzero_setup_esg_report_generation_using_einstein_generative_ai.htm&type=5&language=en_US).

You can save the questions only if you use the template designer to insert question and response content controls. See [Design Document Templates in Microsoft 365 Word](https://help.salesforce.com/s/articleView?id=ind.netzero_manager_design_document_templates_microsoft_365_word.htm&type=5&language=en_US).

1. From the App Launcher, find and select **Disclosure and Compliance Hub**.
2. From the Disclosures and Compliance Hub menu, select **Disclosures and Compliance Hub**.
3. In the In Progress section, for a disclosure, click **Launch External Document**.
    
    ![To save the disclosure responses, open the disclosure document from the In Progress section in Disclosures and Compliance Hub](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-net_zero_user-264-0-0-production-enus/04b063b0-1cd5-4c6e-bb8b-aa01f864c4dc/net_zero_user/images/nzc_disclosure_compliance_hub.png)
4. On the document Home tab, select **Salesforce Disclosure and Compliance Hub for Microsoft 365 Word** or the **Disclosure and Compliance Hub Connector** for Google Docs.
5. To save the responses from the Microsoft 365 Word or Google Doc document to the Assessment Framework, from the available actions in the add-in, select **Save Responses**.
    
    ![To save the responses, select Save Responses from the available actions.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-net_zero_user-264-0-0-production-enus/04b063b0-1cd5-4c6e-bb8b-aa01f864c4dc/net_zero_user/images/nzc_disclosure_save_responses.png)

The responses are saved to Assessment Question Response, which is linked to an assessment record. The assessment record is attached to the disclosure record.

#### See Also

- [Author Disclosures by Using Microsoft 365 Word](https://help.salesforce.com/s/articleView?id=ind.netzero_manager_disclosure_authoring_by_using_microsoft_365_word.htm&release=264.0.0&type=5 "Author disclosure reports directly in Microsoft 365 Word by using the Salesforce Disclosure and Compliance Hub for Microsoft 365 Word add-in. You can access data in Salesforce while authoring a disclosure.")
- [Author Disclosures by Using Google Docs](https://help.salesforce.com/s/articleView?id=ind.netzero_manager_author_disclosures_with_google_docs.htm&release=264.0.0&type=5 "Author disclosure reports directly in Google Docs by using the Salesforce Disclosure and Compliance Hub Connector add-on. You can access data in Salesforce while authoring a disclosure.")