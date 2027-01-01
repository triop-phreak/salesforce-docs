---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8e8e2ffb173c4f9eba257364fcf86b0d02181877a86789c7479c3afffe800beb
title: Design Document Templates in Microsoft 365 Word
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/netzero_manager_design_document_templates_microsoft_365_word.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.netzero_manager_design_document_templates_microsoft_365_word.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2d88b17e56322791963cfcaf5bdcfc2ffab39d0bbbfdf81bac4ac6d825d9ea49
description: Quickly and efficiently maintain document templates by using the Disclosure and Compliance Hub for Microsoft 365 Word add-in. Use the template designer to generate documents with a structure that the Disclosure and Compliance Hub can comprehend and offer an intelligent authoring experience to end users. Create and edit template documents, and simplify the search for elements, such as questions within the templates. The embedded Word features help prevent syntax errors, and provide a smooth editing and saving experience.
products:
  - Net Zero
release: "264"
---
# Design Document Templates in Microsoft 365 Word

Quickly and efficiently maintain document templates by using the Disclosure and Compliance Hub for Microsoft 365 Word add-in. Use the template designer to generate documents with a structure that the Disclosure and Compliance Hub can comprehend and offer an intelligent authoring experience to end users. Create and edit template documents, and simplify the search for elements, such as questions within the templates. The embedded Word features help prevent syntax errors, and provide a smooth editing and saving experience.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions&nbsp;with the <span>Net Zero Cloud</span> Growth license. To edit Word documents, you need a Microsoft 365 license</td></tr></tbody></table>

## Complete the Prerequisites

Before you design a document template by using Microsoft 365 Word, complete the prerequisites.

1. To access an external system from Salesforce, configure your authentication settings.
    
    See [Set Up Your External Authentication](https://help.salesforce.com/s/articleView?id=ind.netzero_manager_disclosure_authoring_by_using_microsoft_365_word.htm&release=264.0.0&type=5 "Author disclosure reports directly in Microsoft 365 Word by using the Salesforce Disclosure and Compliance Hub for Microsoft 365 Word add-in. You can access data in Salesforce while authoring a disclosure.").
2. To add disclosure questions, create disclosure questions.
    
    See [Create Disclosure Questions and Guidance](https://help.salesforce.com/s/articleView?id=ind.netzero_manager_design_document_templates_microsoft_365_word.htm&release=264.0.0&type=5 "Use Discovery Framework to create, import, and export disclosure questions. Then, use the questions to generate a document template in Microsoft 365 Word. Use the guidance from an active assessment question version when you check for the guidance in the disclosure document.").
3. To use the Salesforce Disclosure and Compliance Hub to author disclosures in Word, link your Microsoft Azure account with your Salesforce account.
    
    See [Link Your Microsoft Azure and Salesforce Accounts by Using Design Document Template](https://help.salesforce.com/s/articleView?id=ind.netzero_manager_design_document_templates_microsoft_365_word.htm&release=264.0.0&type=5 "To use the Salesforce Disclosure and Compliance Hub to author disclosures in Word, link your Microsoft Azure account with your Salesforce account.").
4. To author disclosures by using Microsoft 365 Word, add the Salesforce Disclosure and Compliance Hub for Microsoft 365 Word add-in.
    
    See [Add Salesforce Disclosure and Compliance Hub for Microsoft 365 Word Add-in in Microsoft 365 Word](https://help.salesforce.com/s/articleView?id=ind.netzero_manager_disclosure_authoring_by_using_microsoft_365_word.htm&release=264.0.0&type=5 "Author disclosure reports directly in Microsoft 365 Word by using the Salesforce Disclosure and Compliance Hub for Microsoft 365 Word add-in. You can access data in Salesforce while authoring a disclosure.").

## Create Disclosure Questions and Guidance

Use Discovery Framework to create, import, and export disclosure questions. Then, use the questions to generate a document template in Microsoft 365 Word. Use the guidance from an active assessment question version when you check for the guidance in the disclosure document.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
          <colgroup>
            <col style="width:50%">
            <col style="width:50%">
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="vertical-align:top;" id="d6405e182">User Permissions Needed</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d6405e182 ">To create questions and guidance:</td>

              <td class="slds-cell-wrap" style="vertical-align:top;" headers="d6405e182 ">Disclosure and Compliance Hub User</td>

            </tr>
          </tbody>
        </table>

1. From the App Launcher, find and select **Assessment Questions**.
2. Click **New**.
3. Provide a name for the question.
4. Select a **Text** or **Text Area** question data type.
5. Select a question category.
6. To make the question the active version, select **Active**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-net_zero_user-264-0-0-production-enus/04b063b0-1cd5-4c6e-bb8b-aa01f864c4dc/images/icon_note.png)
    
    Note Salesforce derives the question label on a form based on the question text field from the active version of the question.
7. Save your changes.
8. On the Related tab, in the Assessment Question Versions section, click the active version.
9. Enter the guidance for the assessment question version. If you don't see the Guidance Information field, ask your Salesforce admin to add it in the page layout.
    
    The text from the active assessment question version appears as guidance for the question when you create a document template.
    
    See [Search for Disclosure Guidance](https://help.salesforce.com/s/articleView?id=ind.netzero_manager_search_for_disclosure_guidance.htm&release=264.0.0&type=5 "A disclosure question can have multiple related questions and the guidance provided with the question from the disclosure authority describes the expected response for each of them. You can view the guidance associated with the question by drilling down on the question from the add-in. Rich text is supported for guidance text.") and [Analyze the Answers with Einstein Generative AI](https://help.salesforce.com/s/articleView?id=ind.netzero_manager_analyze_answers_using_einstein_generative_ai.htm&release=264.0.0&type=5 "Improve environment, social, and governance (ESG) report accuracy by using the generative AI capabilities of the Salesforce Disclosure and Compliance Hub for Microsoft 365 Word Word add-in or the Salesforce Disclosure and Compliance Hub Connector add-on. Generative AI compares the question, guidance for the question, and the response to identify distinct guidelines to evaluate the response. It then compares the answer with the identified guidelines to evaluate the response. Generative AI identifies the shortcomings and provides feedback on how to improve the response. To evaluate the validity and correctness of a response, an accuracy percentage score is shown by considering criteria such as the completeness of the answer and the syntax.").
10. Assign questions to the assessment question set.
    
    Question sets make it easier for you to reuse questions across contexts, such as to search for questions and then add the question sets to a document template.
    
    See [Assign Questions to Question Sets](https://help.salesforce.com/s/articleView?id=ind.fsc_assign_questions_to_question_sets.htm&type=5&language=en_US).

## Link Your Microsoft Azure and Salesforce Accounts by Using Design Document Template

To use the Salesforce Disclosure and Compliance Hub to author disclosures in Word, link your Microsoft Azure account with your Salesforce account.

1. From the App Launcher, find and select **Design Document Template**.
2. Click **Link your account**.
    
    ![Link your Microsoft Azure and Salesforce accounts](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-net_zero_user-264-0-0-production-enus/04b063b0-1cd5-4c6e-bb8b-aa01f864c4dc/net_zero_user/images/nzc_design_document_template_link_accounts.png)

## Create Document Templates in Design Document Template

Save time by creating a document template in the design document template.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
          <colgroup>
            <col style="width:50%">
            <col style="width:50%">
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="vertical-align:top;" id="d6405e383">User Permissions Needed</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d6405e383 ">To create disclosure report templates by using the Disclosure and Compliance Hub for
                Microsoft 365 Word add-in:</td>

              <td class="slds-cell-wrap" style="vertical-align:top;" headers="d6405e383 ">Disclosure and Compliance Hub plugin for Microsoft 365 for Designer</td>

            </tr>
          </tbody>
        </table>

1. From the App Launcher, find and select **Design Document Template**.
2. Click **Create Template**.
3. Enter a name for the template.
4. Select the **Microsoft 365 Word** template type.
5. To use the document to design a disclosure template, make sure that the usage type field is empty.
6. To create a document template by using the editor, click **Open in Microsoft 365**.
7. On the document Home tab, select **Salesforce Disclosure and Compliance Hub for Microsoft 365 Word**.
8. Save your changes.
9. Update the blank document.
10. To upload the document to the template designer, from the quick actions in the add-in, select **Save as Document Template to Salesforce**.
11. Close the document.
12. Save and activate the template.

## Manage Sections in Disclosure Document Template

Organize and structure the disclosure content into distinct and coherent sections or blocks within a document template to easily navigate to and understand the content. Define specific formatting and properties for various parts of the document. Add specific questions and question sets.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
          <colgroup>
            <col style="width:50%">
            <col style="width:50%">
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="vertical-align:top;" id="d6405e524">User Permissions Needed</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d6405e524 ">To create disclosure report templates by using the Disclosure and Compliance Hub for
                Microsoft 365 Word add-in:</td>

              <td class="slds-cell-wrap" style="vertical-align:top;" headers="d6405e524 ">Disclosure and Compliance Hub plugin for Microsoft 365 for Designer</td>

            </tr>
          </tbody>
        </table>

1. From the App Launcher, find and select **Design Document Template**.
2. Expand the document template and select the document version in the Draft status.
3. To create the document template by using the editor, click **Open in Microsoft 365**.
4. On the document Home tab, select **Salesforce Disclosure and Compliance Hub for Microsoft 365 Word**.
5. On the Document tab, click **Insert Section**.
6. Enter the section header.
7. To insert a subsection, in the section region, click **Insert Section**.
    
    You can quickly navigate to specific sections and include the appropriate questions and question sets within each section. You can add up to two levels of subsections.
8. To delete a section, from quick actions for the section on the Document tab, select **Delete**.
    
    Deleting the section header text doesn’t delete the section in the add-in pane.
9. From the quick actions in the add-in, select **Save as Document Template to Salesforce**.
10. Close the document.
11. Save and activate the template.

## Manage Questions and Question Sets in a Disclosure Document Template

Search for question sets while you design disclosure document templates by using the Salesforce Disclosure and Compliance Hub for Microsoft 365 Word add-in. The search results show a count of assessment questions of the type text and text area of the question sets based on the search term. When you insert a question set in the document, the related questions are inserted in the document.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
          <colgroup>
            <col style="width:50%">
            <col style="width:50%">
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="vertical-align:top;" id="d6405e667">User Permissions Needed</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d6405e667 ">To create disclosure report templates by using the Disclosure and Compliance Hub for
                Microsoft 365 Word add-in:</td>

              <td class="slds-cell-wrap" style="vertical-align:top;" headers="d6405e667 ">Disclosure and Compliance Hub plugin for Microsoft 365 for Designer</td>

            </tr>
          </tbody>
        </table>

1. From the App Launcher, find and select **Design Document Template**.
2. Expand the document template and select the document version in the Draft status.
3. To create the document template by using the editor, click **Open in Microsoft 365**.
4. On the document Home tab, select **Salesforce Disclosure and Compliance Hub for Microsoft 365 Word**.
5. On the Document tab, click **Insert Questions**.
6. On the Question Framework tab, to view question sets, search with a related keyword.
7. Select a question set, select a position in the document, and then click **Insert Question Set**.
    
    The question set and its related questions are added in the document. The related question set in the add-in pane is updated only when you exit a question set in the document.
8. To delete a question set, from the quick actions for the question set on the Document tab, select **Delete**.
9. To delete a question, select the question in the document and delete.
10. From the quick actions in the add-in, select **Save as Document Template to Salesforce**.
11. Close the document.
12. Save and activate the template.

Retrieve the global key for the document template and add the key in the document definition version. Use this document definition version to create a disclosure record. See [Retrieve a Document Template Global Key](https://help.salesforce.com/s/articleView?id=ind.netzero_setup_configure_disclosure_generation.htm&type=5&language=en_US).

#### See Also

- [Create Questions](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_create_questions.htm&type=5&language=en_US)
- [Define Disclosure Document Generation](https://help.salesforce.com/s/articleView?id=ind.netzero_setup_configure_disclosure_generation.htm&type=5&language=en_US)
- [Set Up Disclosure Metadata](https://help.salesforce.com/s/articleView?id=ind.netzero_setup_set_up_disclosure_metadata.htm&type=5&language=en_US)
- [Author Disclosures by Using Microsoft 365 Word](https://help.salesforce.com/s/articleView?id=ind.netzero_manager_disclosure_authoring_by_using_microsoft_365_word.htm&type=5&language=en_US)