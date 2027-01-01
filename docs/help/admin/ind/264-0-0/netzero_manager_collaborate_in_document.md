---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9000709554536418b2862e046b212cc6a8e98fe1c09623b19871a494906fb974
title: Collaborate in a Document
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/netzero_manager_collaborate_in_document.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.netzero_manager_collaborate_in_document.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a7e11e0c10b2d28e72a40b55c384d279b3b7ea1067d4e9fc1af9dacafa980a10
description: Use the content you organized to collaborate in reports and disclosures with your stakeholders by opening the document from Information Library. Collaborate in the document to edit and manage rich text content, which includes its appearance, lists, hyperlinks, and Data Links. You can also use your content to create snippets in your document.
products:
  - Net Zero
release: "264"
---
# Collaborate in a Document

Use the content you organized to collaborate in reports and disclosures with your stakeholders by opening the document from Information Library. Collaborate in the document to edit and manage rich text content, which includes its appearance, lists, hyperlinks, and Data Links. You can also use your content to create snippets in your document.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with the <span>Net Zero Cloud</span> Growth license. To edit Word documents, you need a Microsoft 365 license. To edit Google documents, you need a Google account</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d34337e75">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d34337e75 ">To collaborate in a document:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d34337e75 ">
              <p>Manage Materiality Assessment</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Manage Information Library</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d34337e75 "> To generate disclosure reports by using the Salesforce Disclosure and
              Compliance Hub for Microsoft 365 Word add-in:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d34337e75 ">Disclosure and Compliance Hub plugin for Microsoft 365</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d34337e75 ">To generate disclosure reports by using the Salesforce Disclosure and
              Compliance Hub Connector add-on for Google Docs:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d34337e75 ">Disclosure and Compliance Hub plugin for Google Docs</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-net_zero_user-264-0-0-production-enus/04b063b0-1cd5-4c6e-bb8b-aa01f864c4dc/images/icon_note.png)

Note You must [enable Disclosure and Compliance Hub](https://help.salesforce.com/s/articleView?id=ind.netzero_setup_enable_disclosure_and_compliance_hub.htm&language=en_US). You must also configure your org to use Word via [External Document Storage Configuration](https://help.salesforce.com/s/articleView?id=ind.netzero_setup_integrate_microsoft_365_azure_with_salesforce_for_net_zero_cloud.htm&language=en_US), and the current user must have an authorized Named Credential for Microsoft 365.

## Open a Document from Information Library

Choose the documents that you want to collaborate in to create rich text content for reports and disclosures.

1. From the App Launcher, find and select **Information Library**.
2. In the Topics tab, click **Collaborate in Document**.
3. If you haven’t created documents associated with Information Library before, click **Create Document**.
4. If you previously created documents associated with Information Library, select the document that you want to collaborate on or **Create Document**.

## Create a Snippet in a Document

Select rich text content on a document that you’re collaborating on to create snippets that you can save to your Information Library.

1. From the App Launcher, find and select **Information Library**.
2. In the Topics tab, click **Collaborate in Document**.
3. Select the document that you want to collaborate on or **Create Document**.
4. On the document Home tab, select **Salesforce Disclosure and Compliance Hub for Microsoft 365 Word** or the **Disclosure and Compliance Hub Connector** for Google Docs..
5. Select a response in the document, and from the available actions on the Document tab, select **Push Content to Library**.
6. Enter a snippet name.
7. Select a language and format.
8. If you’re creating a snippet under a topic, select the Information Library topic to link the snippet.
9. Select the usage type and category.
10. Save your changes.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-net_zero_user-264-0-0-production-enus/04b063b0-1cd5-4c6e-bb8b-aa01f864c4dc/images/icon_note.png)
    
    Note If the snippets have Data Links within them, the values in the Data Links are stored as plain text in Information Library.

#### See Also

- [Link Report Content With Source to Create Latest and Auditable Reports](https://help.salesforce.com/s/articleView?id=ind.netzero_manager_create_esg_reports_by_using_snippets_and_data_links.htm&release=264.0.0&type=5 "Create accurate and auditable environmental, social, and governance (ESG) reports in Microsoft 365 Word or Google Docs documents. Link data in the report with its source by using snippets and data links.")