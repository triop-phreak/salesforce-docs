---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ad15e69f11ee541a8af3293d92cea2c1c3839af5624e2cfd8aadb6cadcebf274
title: Design Document Templates in Google Docs
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/netzero_manager_design_document_templates_google_docs.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.netzero_manager_design_document_templates_google_docs.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 235181565497945d93d46902fd955fa26d291c9d160cb6fbb7c9f0c7fc2e08c8
description: Quickly and efficiently maintain document templates by using the Salesforce Disclosure and Compliance Hub Connector add-on. Use the template designer to generate documents with a structure that the Disclosure and Compliance Hub can comprehend and offer an intelligent authoring experience to end users. Create and edit template documents, and simplify the search for elements, such as questions within the templates. The embedded Google Docs features help prevent syntax errors, and provide a smooth editing and saving experience.
products:
  - Net Zero
release: "264"
---
# Design Document Templates in Google Docs

Quickly and efficiently maintain document templates by using the Salesforce Disclosure and Compliance Hub Connector add-on. Use the template designer to generate documents with a structure that the Disclosure and Compliance Hub can comprehend and offer an intelligent authoring experience to end users. Create and edit template documents, and simplify the search for elements, such as questions within the templates. The embedded Google Docs features help prevent syntax errors, and provide a smooth editing and saving experience.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions&nbsp;with the <span>Net Zero Cloud</span> Growth license</td></tr></tbody></table>

#### See Also

- [Create Questions](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_create_questions.htm&type=5&language=en_US)
- [Define Disclosure Document Generation](https://help.salesforce.com/s/articleView?id=ind.netzero_setup_configure_disclosure_generation.htm&type=5&language=en_US)
- [Set Up Disclosure Metadata](https://help.salesforce.com/s/articleView?id=ind.netzero_setup_set_up_disclosure_metadata.htm&language=en_US)
- [Author Disclosures by Using Google Docs](https://help.salesforce.com/s/articleView?id=ind.netzero_manager_author_disclosures_with_google_docs.htm&release=264.0.0&type=5 "Author disclosure reports directly in Google Docs by using the Salesforce Disclosure and Compliance Hub Connector add-on. You can access data in Salesforce while authoring a disclosure.")

## Complete the Prerequisites

Before you design a document template by using Google Docs, complete the prerequisites.

1. To access an external system from Salesforce, configure your authentication settings.
    
    See [Set Up Your External Authentication](https://help.salesforce.com/s/articleView?id=ind.netzero_manager_disclosure_authoring_by_using_microsoft_365_word.htm&release=264.0.0&type=5 "Author disclosure reports directly in Microsoft 365 Word by using the Salesforce Disclosure and Compliance Hub for Microsoft 365 Word add-in. You can access data in Salesforce while authoring a disclosure.").
2. To add disclosure questions, create disclosure questions.
    
    See [Create Disclosure Questions and Guidance](https://help.salesforce.com/s/articleView?id=ind.netzero_manager_design_document_templates_microsoft_365_word.htm&release=264.0.0&type=5 "Use Discovery Framework to create, import, and export disclosure questions. Then, use the questions to generate a document template in Microsoft 365 Word. Use the guidance from an active assessment question version when you check for the guidance in the disclosure document.").
3. To use the Salesforce Disclosure and Compliance Hub Connector add-on to author disclosures in Google Docs, link your Google account with your Salesforce account.
    
    See [Link Your Google and Salesforce Accounts by Using Design Document Template](https://help.salesforce.com/s/articleView?id=ind.netzero_manager_design_document_templates_google_docs.htm&release=264.0.0&type=5 "To use the Salesforce Disclosure and Compliance Hub Connector add-on to author disclosures in Google Docs, link your Google account with your Salesforce account.").
4. To author disclosures by using Google Docs, add the Salesforce Disclosure and Compliance Hub Connector add-on.
    
    See [Add Salesforce Disclosure and Compliance Hub Connector Add-on in Google Docs](https://help.salesforce.com/s/articleView?id=ind.netzero_manager_author_disclosures_with_google_docs.htm&release=264.0.0&type=5 "Author disclosures by using Google Docs by adding the Salesforce Disclosure and Compliance Hub Connector add-on.").

## Link Your Google and Salesforce Accounts by Using Design Document Template

To use the Salesforce Disclosure and Compliance Hub Connector add-on to author disclosures in Google Docs, link your Google account with your Salesforce account.

1. From the App Launcher, find and select **Design Document Template**.
2. Click **Link your account**.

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
              <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="vertical-align:top;" id="d8145e239">User Permissions Needed</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d8145e239 "> To create disclosure report templates by using the Salesforce Disclosure and
                Compliance Hub Connector add-on for Google Docs:</td>

              <td class="slds-cell-wrap" style="vertical-align:top;" headers="d8145e239 ">Disclosure and Compliance Hub Template Designer for Google Docs</td>

            </tr>
          </tbody>
        </table>

1. From the App Launcher, find and select **Design Document Template**.
2. Click **Create Template**.
3. In Template Details, enter these details:
    - Enter the template name.
    - Select Google Docs as the template type.
    - Select JSON as the token mapping method.
4. Select the document template usage type.
5. Save the document template version.
6. Click **Open in Google Docs**.
    
    When you open the Google Docs editor for the first time, you must follow the guided flow to log in to your Google account.
7. On the document Home tab, select **Disclosure and Compliance Hub Connector**.
8. Make necessary modifications to the document template.
9. Save your changes.
10. Click **OK**.
11. Reload the Design Document Template record page.
    
    You can view the file designed in the Google Docs editor in the previewer.
12. To upload the document to the template designer, from the quick actions in the add-on, select **Save as Document Template to Salesforce**.
13. Save your changes.
14. You can perform these actions on the template designer:
    - To download the template, click **Download File**.
    - To edit the template, click **Open in Google Docs**.
    - To activate the template, click **Activate**. After you activate a document template, you can't delete the associated Google Docs file.
    - To delete the template, click **Delete** from the dropdown.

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
              <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="vertical-align:top;" id="d8145e437">User Permissions Needed</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d8145e437 "> To create disclosure report templates by using the Salesforce Disclosure and
                Compliance Hub Connector add-on for Google Docs:</td>

              <td class="slds-cell-wrap" style="vertical-align:top;" headers="d8145e437 ">Disclosure and Compliance Hub Template Designer for Google Docs</td>

            </tr>
          </tbody>
        </table>

1. From the App Launcher, find and select **Design Document Template**.
2. Expand the document template and select the document version in the Draft status.
3. To create the document template by using the editor, click **Open in Google Docs**.
4. On the document Home tab, select **Disclosure and Compliance Hub Connector**.
5. On the Document tab, click **Insert Section**.
6. Enter the section header.
7. To insert a subsection, in the section region, click **Insert Section**.
    
    You can quickly navigate to specific sections and include the appropriate questions and question sets within each section. You can add up to two levels of subsections.
8. To delete a section, from quick actions for the section on the Document tab, select **Delete**.
    
    Deleting the section header text doesn’t delete the section in the add-in pane.
9. From the quick actions in the add-on, select **Save as Document Template to Salesforce**.
10. Close the document.
11. Save and activate the template.

## Manage Questions and Question Sets in a Disclosure Document Template

Search for question sets while you design disclosure document templates by using the Salesforce Disclosure and Compliance Hub Connector add-on. The search results show a count of assessment questions of the type text and text area of the question sets based on the search term. When you insert a question set in the document, the related questions are inserted in the document.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
          <colgroup>
            <col style="width:50%">
            <col style="width:50%">
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="vertical-align:top;" id="d8145e580">User Permissions Needed</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d8145e580 "> To create disclosure report templates by using the Salesforce Disclosure and
                Compliance Hub Connector add-on for Google Docs:</td>

              <td class="slds-cell-wrap" style="vertical-align:top;" headers="d8145e580 ">Disclosure and Compliance Hub Template Designer for Google Docs</td>

            </tr>
          </tbody>
        </table>

1. From the App Launcher, find and select **Design Document Template**.
2. Expand the document template and select the document version in the Draft status.
3. To create the document template by using the editor, click **Open in Google Docs**.
4. On the document Home tab, select **Disclosure and Compliance Hub Connector**.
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