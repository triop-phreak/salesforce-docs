---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 700f4436f7cc487cc4da0a06210db81ae8d3bf741c2e5d13734965f0bc2d5947
title: Manage Snippets in Information Library
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/netzero_manager_manage_snippets_in_information_library.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.netzero_manager_manage_snippets_in_information_library.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3eaddcba8864542bd2f6f8447360f5c42b870f6643b79e31c24da2f6ed1ee971
description: Use snippets to collect ESG information in the form of rich text content, which you can modify and use across your reports and disclosures.
products:
  - Net Zero
release: "264"
---
# Manage Snippets in Information Library

Use snippets to collect ESG information in the form of rich text content, which you can modify and use across your reports and disclosures.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with the <span>Net Zero Cloud</span> Growth license</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
          <colgroup>
            <col style="width:50%">
            <col style="width:50%">
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d44697e79">User Permissions Needed</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d44697e79 ">To manage snippets in Information Library:</td>

              <td class="slds-cell-wrap" style="vertical-align:top;" headers="d44697e79 ">
                <p>Manage Materiality Assessment</p>
                <p>AND</p>
                <p style="margin-bottom:0;">Manage Information Library</p>
              </td>

            </tr>
          </tbody>
        </table>

Snippet content is displayed in the topic list view and can come in many forms, such as a formatted table, text, lists, and images. You can edit the content of your snippets and use data links to sync your content with the original source. You can also create language, alternate, and new versions of your snippets.

You can create snippet content directly in Information Library or through a document.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-net_zero_user-264-0-0-production-enus/04b063b0-1cd5-4c6e-bb8b-aa01f864c4dc/images/icon_note.png)

Note Snippets are internally named as DocumentClause records.

## Create a Snippet in Information Library

Collect environmental, social, and governance information in your Information Library to use across reports and disclosures.

1. From the App Launcher, find and select **Information Library**.
2. To create a snippet related to a topic, go to the Topics tab, or to create a snippet related to an assessment question, go to a disclosure tab, such as CSRD.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-net_zero_user-264-0-0-production-enus/04b063b0-1cd5-4c6e-bb8b-aa01f864c4dc/images/icon_note.png)
    
    Note The disclosure tabs appear only if you have assessment questions related to a disclosure type.
3. If you’re creating a snippet without a topic or an assessment question, from the Create New menu, select **Snippet**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-net_zero_user-264-0-0-production-enus/04b063b0-1cd5-4c6e-bb8b-aa01f864c4dc/images/icon_note.png)
    
    Note If you create a snippet without a topic or an assessment question, the snippet goes to the unassigned section of your Information Library list view.
4. If you’re creating a snippet under a topic or an assessment question, from the actions menu of the topic or the question, select **New Snippet**.
5. Enter the snippet information in the form fields and save your changes.

#### See Also

- [Set Up Disclosure Metadata](https://help.salesforce.com/s/articleView?id=ind.netzero_setup_set_up_disclosure_metadata.htm&language=en_US)

## Associate an Existing Snippet to a Topic or a Question in Information Library

Associate an existing snippet to a topic or an assessment question in your Information Library. Use the snippet to collect and use environmental, social, and governance (ESG) information across reports and disclosures.

1. From the App Launcher, find and select **Information Library**.
2. To associate a snippet to a topic, go to the Topics tab, or to associate a snippet to an assessment question, go to a disclosure tab.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-net_zero_user-264-0-0-production-enus/04b063b0-1cd5-4c6e-bb8b-aa01f864c4dc/images/icon_note.png)
    
    Note The disclosure tabs appear only if you have assessment questions related to a disclosure type.
3. From the action menu of the topic or the question, select **Add Existing Snippet**.
4. Enter the snippet information and save your changes.

## Edit a Snippet’s Content in Information Library

Modify Environmental, Social, and Governance information in your Information Library, such as the information’s formatting and rich text content.

1. From the App Launcher, find and select **Information Library**.
2. In the Topics tab or the disclosure type tab, select a snippet.
3. To edit the snippet content, on the Content tab, click **Edit**.
4. From the format menu, select whether you want your content to be non-formatted or rich text.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-net_zero_user-264-0-0-production-enus/04b063b0-1cd5-4c6e-bb8b-aa01f864c4dc/images/icon_note.png)
    
    Note You can edit non-formatted content in the plain text area. You can use the rich text editor to edit rich text content’s appearance, lists, alignment, hyperlinks, Data Links, and other aspects.
5. Save your changes.

## Add Data Links to Snippet Content

Use data links to sync, retrieve, and reference your snippet content from the original content source.

1. From the App Launcher, find and select **Information Library**.
2. In the Topics tab or the disclosure type tab, select a snippet.
3. In the Data Links sidebar, click **New Data Link**.
4. Select the Object, Record, Field, and Field Value of the Data Link, and click **Insert**.
5. Select the **Content** tab and click **Edit**.
6. Click the actions menu and select **Rich Text**.
7. Click **Data Link** in the text editor and place the cursor where you want to insert the value of the data link. Select the Data Link that was created.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-net_zero_user-264-0-0-production-enus/04b063b0-1cd5-4c6e-bb8b-aa01f864c4dc/images/icon_note.png)
    
    Note Removing a Data Link also removes the association of the data link with the snippet. If the Data Link is within a snippet’s content, the content is no longer linked.

## Resync Data Links

If your snippet content doesn’t agree with the latest value from the data link, your data link goes out of sync. In the Data Links sidebar, you can see which Data Links are In Sync or Out of Sync.

1. From the App Launcher, find and select **Information Library**.
2. In the Topics tab or the disclosure type tab, select a snippet.
3. Select the actions menu of the Data Link that you want to resync, and select **Sync**.
4. Confirm that you want to resync the data link and click **Sync**.

## Activate a Snippet

Snippets are drafts when you first create them. Activate a snippet to enable it for use across your reports and disclosures.

1. From the App Launcher, find and select **Information Library**.
2. In the Topics tab or the disclosure type tab, select a snippet.
3. From the actions menu, select **Activate** and update the clause status to Active.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-net_zero_user-264-0-0-production-enus/04b063b0-1cd5-4c6e-bb8b-aa01f864c4dc/images/icon_note.png)
    
    Note After you activate a snippet, you can’t edit its content or data links.

## Create an Alternate Snippet

Create an alternate snippet for snippets with the same subject matter that use different tones or outputs that can be applied to various platforms.

1. From the App Launcher, find and select **Information Library**.
2. Go to the Topics tab or the disclosure type tab.
3. From the snippet’s actions menu, select **Add Alternate Snippet**.
4. Enter the snippet information in the form fields and save your changes.

## Create a New Version of a Snippet

To apply the content of a snippet in a different context, create a new version of the snippet.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-net_zero_user-264-0-0-production-enus/04b063b0-1cd5-4c6e-bb8b-aa01f864c4dc/images/icon_note.png)

Note You can only create a new version of an active snippet.

1. From the App Launcher, find and select **Information Library**.
2. In the Topics tab or the disclosure type tab, select a snippet.
3. From the actions menu, and select **Create New Version**.
4. Enter the snippet information in the form fields and save your changes.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-net_zero_user-264-0-0-production-enus/04b063b0-1cd5-4c6e-bb8b-aa01f864c4dc/images/icon_note.png)
    
    Note When you create a new version of a snippet, your Data Links are copied over to the new snippet.

## Create a Snippet in a New Language

Create a snippet in another language for the same subject matter.

1. From the App Launcher, find and select **Information Library**.
2. Go to the Topics tab or the disclosure type tab.
3. From the snippet set’s actions menu, select **New Language Snippet**.
4. Enter the snippet information in the form fields and select your desired language.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-net_zero_user-264-0-0-production-enus/04b063b0-1cd5-4c6e-bb8b-aa01f864c4dc/images/icon_note.png)
    
    Note You can create only one snippet per language under each snippet set.
5. Save your changes.

#### See Also

- [Create a Snippet in a Document](https://help.salesforce.com/s/articleView?id=ind.netzero_manager_collaborate_in_document.htm&release=264.0.0&type=5 "Select rich text content on a document that you’re collaborating on to create snippets that you can save to your Information Library.")
- [Save Snippets to Information Library](https://help.salesforce.com/s/articleView?id=ind.netzero_manager_create_esg_reports_by_using_snippets_and_data_links.htm&release=264.0.0&type=5 "To collect and organize information into a single source and use the information across multiple reports and disclosures use snippets from the Information Library. When you author your report, to reuse some of the information in the report across other reports, you can save the information as snippets in the Information Library. You can get approval from stakeholders on your ESG snippets and open a document to collaborate and reuse your snippets across reports.")
- [Rich Text Area Field Considerations](https://help.salesforce.com/s/articleView?id=platform.fields_rich_text_area_limitations.htm&type=5&language=en_US)
- [Image 1MB Max Size](https://help.salesforce.com/s/articleView?id=000381037&type=1&language=en_US)

## Revise Snippets with Einstein Generative AI

Summarize, elaborate, or rephrase snippets with Einstein generative AI. Snippet revision improves process efficiency and enhances snippet credibility and accuracy.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="vertical-align:top;" id="d44697e789">User Permissions</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="User Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d44697e789 "> To manage the Information Library with generative AI:</td>

                <td class="slds-cell-wrap" style="vertical-align:top;" headers="d44697e789 ">Use Einstein for Information Library </td>

              </tr>
            </tbody>
          </table>

Before you begin, be sure to turn on the Einstein generative AI features. To revise snippets, with Einstein generative AI, turn on Einstein for Information Library.

See [Enable Einstein for Information Library](https://help.salesforce.com/s/articleView?id=ind.netzero_setup_enable_einstein_for_dch.htm&type=5&language=en_US).

1. From the App Launcher, find and select **Information Library**.
2. In the Topics tab or the disclosure type tab, select a snippet. Only a snippet in the draft status can be revised.
3. To revise the snippet content with generative AI, in the Content tab, click **Revise with Einstein**.
4. Select a revise action and click **Revise**.
    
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
5. To further modify the snippet, click **Revise**, and select an action.
6. To use the revised snippet, click **Copy Response**, and then paste the answer to the snippet content.
7. Save your changes.

#### See Also

- [Enable Disclosure and Compliance Hub](https://help.salesforce.com/s/articleView?id=ind.netzero_setup_enable_disclosure_and_compliance_hub.htm&type=5&language=en_US)

## Add Assessment Questions to Snippets

Connect snippets to the questions they answer and reference your snippet content in the assessment question. When you open a snippet, you can see the questions it addresses.

1. From the App Launcher, find and select **Information Library**.
2. In the Topics tab, select a snippet.
3. In the Assessment Questions sidebar, click **Assign Questions**.
4. Select the disclosure type.
5. Select the questions and click **Assign**.
    
    From the assigned questions, view the guidance for a question and edit your snippet content.

## How Rich Text Snippets are Handled in Documents

When working with rich text snippets in a Microsoft Word or Google Doc document, consider these points.

- Unsupported Content or Styles: When a rich text snippet is inserted into a Word or Google Doc, some elements or styles might not be compatible and won't render correctly. To ensure content alignment, you'll need to manually reinsert the missing content in the document or save the document back to Salesforce.
- Nested Rich Text: When a rich text snippet is nested in another rich text block, the spacing may be misaligned between the Salesforce and Word or Google Doc versions. This behavior is not consistent at all times and may vary depending on the formatting used.