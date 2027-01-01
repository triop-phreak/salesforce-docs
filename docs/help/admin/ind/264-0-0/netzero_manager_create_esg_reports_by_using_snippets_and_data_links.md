---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 04729985743de2904148c842fdccd5079721d44229af6f2e3e44a0372f4986cf
title: Link Report Content With Source to Create Latest and Auditable Reports
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/netzero_manager_create_esg_reports_by_using_snippets_and_data_links.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.netzero_manager_create_esg_reports_by_using_snippets_and_data_links.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 807b234d4e84beed9b2189ba52c3af802cc46c02ac0bb0279d1d59e9013022fc
description: Create accurate and auditable environmental, social, and governance (ESG) reports in Microsoft 365 Word or Google Docs documents. Link data in the report with its source by using snippets and data links.
products:
  - Net Zero
release: "264"
---
# Link Report Content With Source to Create Latest and Auditable Reports

Create accurate and auditable environmental, social, and governance (ESG) reports in Microsoft 365 Word or Google Docs documents. Link data in the report with its source by using snippets and data links.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with the Net Zero Cloud Growth license or the Net Zero Cloud User add-on license and the Agentforce for Net Zero Cloud add-on license. Einstein generative AI is available in Lightning Experience. To edit Word documents, you need a Microsoft 365 license. To edit Google documents, you need a Google account</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with the Salesforce Foundations license.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">To purchase the Agentforce for Net Zero Cloud add-on, contact your Salesforce account executive</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="vertical-align:top;" id="d19345e84">User Permissions</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d19345e84 ">To generate disclosure reports with the Salesforce Disclosure and Compliance Hub for
              Microsoft 365 Word add-in:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d19345e84 ">Disclosure and Compliance Hub plugin for Microsoft 365</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d19345e84 "> To generate disclosure reports by using the Salesforce Disclosure and
              Compliance Hub Connector add-on for Google Docs:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d19345e84 ">Disclosure and Compliance Hub plugin for Google Docs</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d19345e84 ">To analyze and improve disclosure accuracy by using generative AI:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d19345e84 ">Use Einstein to Analyze Disclosure Response</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d19345e84 ">To manage prompt templates with Prompt Builder:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d19345e84 ">Manage Prompt Templates</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d19345e84 ">To run prompt templates by using generative AI features:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d19345e84 ">Execute Prompt Templates</td>

          </tr>
        </tbody>
      </table>

Confirm that your Salesforce admin set up Einstein generative AI for Net Zero Cloud. See [ESG Report Generation by Using Einstein Generative AI](https://help.salesforce.com/s/articleView?id=ind.netzero_setup_esg_report_generation_using_einstein_generative_ai.htm&type=5&language=en_US).

To make sure that the latest content is available to users, synchronize the content linked in the Word document with Salesforce records. When you create reports, use data links to connect content directly to Salesforce fields, snippets to link document content to the Information Library, and embedded snippets for synchronized updates across documents and Salesforce records.

## Insert Reusable Content from Information Library

Search for and insert the content stored in the Information Library into a Microsoft 365 Word document as a snippet link. The Information Library is a single source where you can collect and organize reusable disclosures from multiple reports. The search results show the 25 most recent active clauses based on the relevance.

1. From the App Launcher, find and select **Disclosure and Compliance Hub**.
2. From the Disclosures and Compliance Hub menu, select **Disclosures and Compliance Hub**.
3. In the In Progress section, for a disclosure, click **Launch External Document**.
    
    ![To insert reusable content from Information Library, open the disclosure document from the In Progress section in Disclosures and Compliance Hub](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-net_zero_user-264-0-0-production-enus/04b063b0-1cd5-4c6e-bb8b-aa01f864c4dc/net_zero_user/images/nzc_disclosure_compliance_hub.png)
4. On the document Home tab, select **Salesforce Disclosure and Compliance Hub for Microsoft 365 Word** or the **Disclosure and Compliance Hub Connector** for Google Docs.
5. On the Library tab, enter keywords in the search box, and press Enter to initiate the search.
6. From the search results, select the snippet, and click **Insert as Snippet Link**.

## Insert Data Links from Salesforce Records

To associate the environmental, social, and governance (ESG) report content with a Salesforce record and fields use data links. You can view any changes in the disclosure document or the Salesforce records associated with the data link and synchronize the data to always report the latest disclosure content.

1. From the App Launcher, find and select **Disclosure and Compliance Hub**.
2. In the In Progress section, for a disclosure, click **Launch External Document**.
    
    ![To insert data links, open the disclosure document from the In Progress section in Disclosures and Compliance Hub](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-net_zero_user-264-0-0-production-enus/04b063b0-1cd5-4c6e-bb8b-aa01f864c4dc/net_zero_user/images/nzc_disclosure_compliance_hub.png)
3. On the document Home tab, select **Salesforce Disclosure and Compliance Hub for Microsoft 365 Word** or the **Disclosure and Compliance Hub Connector** for Google Docs.
4. Go to the section in the document where you want to insert data from Net Zero Cloud, and from the available actions on the Document tab, select **Insert Data Links from Salesforce**.
    
    ![To revise the response for a question, go to the question details in the add-in, and select Revise Text from the available actions.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-net_zero_user-264-0-0-production-enus/04b063b0-1cd5-4c6e-bb8b-aa01f864c4dc/net_zero_user/images/nzc_disclosure_insert_data_links.png)
5. Select a Salesforce object, record, and field, and click **Insert**.

The data link content from the Salesforce record is inserted into the document.

## Save Snippets to Information Library

To collect and organize information into a single source and use the information across multiple reports and disclosures use snippets from the Information Library. When you author your report, to reuse some of the information in the report across other reports, you can save the information as snippets in the Information Library. You can get approval from stakeholders on your ESG snippets and open a document to collaborate and reuse your snippets across reports.

1. From the App Launcher, find and select **Disclosure and Compliance Hub**.
2. In the In Progress section, for a disclosure, click **Launch External Document**.
    
    ![To save snippets to Information Library, open the disclosure document from the In Progress section in Disclosures and Compliance Hub](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-net_zero_user-264-0-0-production-enus/04b063b0-1cd5-4c6e-bb8b-aa01f864c4dc/net_zero_user/images/nzc_disclosure_compliance_hub.png)
3. On the document Home tab, select **Salesforce Disclosure and Compliance Hub for Microsoft 365 Word** or the **Disclosure and Compliance Hub Connector** for Google Docs.
4. Select text in the document, and from the available actions on the Document tab, select **Push Content to Library**.
5. Enter a snippet name.
6. Select the language and format.
7. Select the information library topic that you want to link the snippet to.
8. Select the usage type and category.
9. Save your changes.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-net_zero_user-264-0-0-production-enus/04b063b0-1cd5-4c6e-bb8b-aa01f864c4dc/images/icon_note.png)
    
    Note If the snippets have data links within them, the values in the data links are stored as plain text in the Information Library.

## View and Synchronize Linked Content in Disclosure and Compliance Hub Reports

View the linked content in the disclosure document and synchronize the data to make sure that the report has the latest disclosure content. When you synchronize the linked content, any changes in the disclosure document or the Salesforce records associated with the data links are updated in the Salesforce records and fields so that the information can be reused. To make data links easily identifiable, the linked data content is visible within a visual marker in the disclosure document.

1. From the App Launcher, find and select **Disclosure and Compliance Hub**.
2. In the In Progress section, for a disclosure, click **Launch External Document**.
    
    ![To synchronize linked content, open the disclosure document from the In Progress section in Disclosures and Compliance Hub](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-net_zero_user-264-0-0-production-enus/04b063b0-1cd5-4c6e-bb8b-aa01f864c4dc/net_zero_user/images/nzc_disclosure_compliance_hub.png)
3. On the document Home tab, select **Salesforce Disclosure and Compliance Hub for Microsoft 365 Word** or the **Disclosure and Compliance Hub Connector** for Google Docs.
4. On the Linked Content tab, from the Show Links menu, select **All Links**.
5. To get the latest data for snippets and data links from the source records, click **Refresh Contents**.
6. To show the linked content within visual markers, turn on Show Data Links.
    
    The linked content shows one of these statuses:
    
    |  |  |
    | --- | --- |
    | In Sync | When the data in the report is the same as the data in Net Zero Cloud |
    | Out of Sync | When the data in the report doesn’t match the data in Net Zero Cloud |
    | Paused | When you intentionally pause the synchronization, for example when you round off the decimals in your quantitative data |
7. Select a snippet or a data link.
8. In a data link, to synchronize content from a Salesforce record to the document, select **From Salesforce record to document**.
9. In a snippet link, take one of these actions.
    - To synchronize the values from a Salesforce record to the document, from the Sync Content menu, select **From Salesforce record to document**, and click **Sync**.
    - To synchronize the values from the document to a Salesforce record, from the Sync Content menu, select **From document to Salesforce record**, and click **Sync**.
10. To stop synchronizing the content, from the snippet or data link actions menu, select **Pause Sync**.
11. To delete the content, from the snippet or data link actions menu, select **Delete**.

#### See Also

- [Author Disclosures by Using Microsoft 365 Word](https://help.salesforce.com/s/articleView?id=ind.netzero_manager_disclosure_authoring_by_using_microsoft_365_word.htm&release=264.0.0&type=5 "Author disclosure reports directly in Microsoft 365 Word by using the Salesforce Disclosure and Compliance Hub for Microsoft 365 Word add-in. You can access data in Salesforce while authoring a disclosure.")
- [Author Disclosures by Using Google Docs](https://help.salesforce.com/s/articleView?id=ind.netzero_manager_author_disclosures_with_google_docs.htm&release=264.0.0&type=5 "Author disclosure reports directly in Google Docs by using the Salesforce Disclosure and Compliance Hub Connector add-on. You can access data in Salesforce while authoring a disclosure.")
- [Information Library](https://help.salesforce.com/s/articleView?id=ind.netzero_manager_organize_information_library.htm&release=264.0.0&type=5 "Information Library is an Einstein AI-powered library with Environmental, Social, and Governance information. The library helps you collect, manage, collaborate on, and approve ESG data that you can be search and reuse across all ESG reports and disclosures.")