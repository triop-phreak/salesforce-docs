---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bc2ba8168e89349b37527902da123fd2f4a013355e178812b0fe4db978005288
title: Author Disclosures by Using Omniscript Forms
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/netzero_manager_disclosure_authoring_by_using_omniscript_forms.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.netzero_manager_disclosure_authoring_by_using_omniscript_forms.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 703c5b358692c25e2e249a6cd6326ea0882f9b03add2cec1fe3e2442bf60adbe
description: Author disclosure reports and add clauses by using Omniscript forms and Discovery Framework.
products:
  - Net Zero
release: "264"
---
# Author Disclosures by Using Omniscript Forms

Author disclosure reports and add clauses by using Omniscript forms and Discovery Framework.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions&nbsp;with the Net Zero Cloud Growth license</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
          <colgroup>
            <col style="width:50%">
            <col style="width:50%">
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="vertical-align:top;" id="d31723e76">Permission Set Needed</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="Permission Set Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d31723e76 ">To author disclosures using Omniscript forms:</td>

              <td class="slds-cell-wrap" style="vertical-align:top;" headers="d31723e76 ">Disclosure and Compliance Hub User</td>

            </tr>
          </tbody>
        </table>

## Create a Disclosure to Use Omniscript Forms

Create the disclosures that your company shares by using Omniscript, which users can include in their disclosure document. Use Omniscript to create the disclosures that your company shares. Users can include the disclosures in their disclosure document.

1. From the App Launcher, find and select **Disclosures and Compliance Hub**.
2. From the Disclosures and Compliance Hub menu, select **Disclosures and Compliance Hub**.
3. Click **New**.
4. Enter the disclosure name, status, and the dates that the disclosure covers.
5. Select the disclosure category and type.
6. Select the disclosure definition and version where the authoring mode is Omniscript Form.
    
    The disclosure definition version links to the Omniscript that’s used for assessment.
7. Select the disclosure from where the responses are copied.
    
    This subset of disclosures belongs to the same disclosure definition and version.
    
    You can copy the responses only if the installed managed package is configured to copy responses from previous years’ disclosures.
8. Save your changes.
    
    Salesforce shows the questionnaire. You can add your responses to the questions and save your responses. Salesforce then generates an assessment record to store your responses.

## Enter Responses to a Questionnaire

Respond to disclosure questionnaires and manage responses in an Omniscript form. If you pause the questionnaire, your responses are saved and you can resume at any time.

1. From the App Launcher, find and select **Disclosures and Compliance Hub**.
2. From the Disclosures and Compliance Hub menu, select **Disclosures and Compliance Hub**.
3. In the In Progress section, click the form link to resume the incomplete questionnaire.
4. Enter your responses.
    
    If you want to use a response that’s in Information Library, search for it in the snippet sets and insert the response into the document. See [Insert Reusable Content from Information Library](https://help.salesforce.com/s/articleView?id=ind.netzero_manager_create_esg_reports_by_using_snippets_and_data_links.htm&release=264.0.0&type=5 "Search for and insert the content stored in the Information Library into a Microsoft 365 Word document as a snippet link. The Information Library is a single source where you can collect and organize reusable disclosures from multiple reports. The search results show the 25 most recent active clauses based on the relevance.").
5. To record your response, click **Next**.
6. When you’re done, click the disclosure name link, and update the status.
7. Save your changes.

## Generate a Disclosure Document

Use a client-side or server-side Omniscript to generate a disclosure document. You can also create your own Omniscripts to generate documents.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="vertical-align:top;" id="d31723e315">Permission Set Needed</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Permission Set Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d31723e315 ">To generate a disclosure document:</td>

                <td class="slds-cell-wrap" style="vertical-align:top;" headers="d31723e315 ">
                  <p>Omnistudio Admin</p>
                  <p>OR</p>
                  <p style="margin-bottom:0;">Omnistudio User AND DocGen Designer</p>
                </td>

              </tr>
            </tbody>
          </table>

Use the `docGenerationSample/fndSingleDocxLwc` Omniscript to generate a disclosure document from a Microsoft Word DOCX or Microsoft PowerPoint PPTX template.

Enter the Object ID, select a template and the generation options, and preview the generated document. The Object ID is in the URL of the Assessment record that stores your responses. For example, if the Assessment record URL is `https://my.demo.com/lightning/r/Assessment/0U3RN00000004a60AA/view`, the Object ID is `0U3RN00000004a60AA`.

#### See Also

- [Save Snippets to Information Library](https://help.salesforce.com/s/articleView?id=ind.netzero_manager_create_esg_reports_by_using_snippets_and_data_links.htm&release=264.0.0&type=5 "To collect and organize information into a single source and use the information across multiple reports and disclosures use snippets from the Information Library. When you author your report, to reuse some of the information in the report across other reports, you can save the information as snippets in the Information Library. You can get approval from stakeholders on your ESG snippets and open a document to collaborate and reuse your snippets across reports.")
- [Foundation Client-Side Document Generation Omniscript](https://help.salesforce.com/s/articleView?id=ind.doc_gen_foundation_client_side_document_generation_omniscript_394281.htm&language=en_US)