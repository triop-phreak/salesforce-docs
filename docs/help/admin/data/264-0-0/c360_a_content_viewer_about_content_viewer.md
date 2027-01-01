---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bda2d3b1a0bf1c60da78cee48c133c1d555c237b57bb3bb2d2f1cde99bbb9118
title: About Content Viewer
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_content_viewer_about_content_viewer.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_content_viewer_about_content_viewer.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 176cbe24e046f2595c3d06dc9843880445b3989e7ea07efd451896035ec6cd78
description: Content Viewer shows harmonized content in a consistent format so that service reps can read and verify sources without leaving Service Console or Agentforce.
products:
  - Data 360
release: "264"
---
# About Content Viewer

Content Viewer shows harmonized content in a consistent format so that service reps can read and verify sources without leaving Service Console or Agentforce.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>All Editions</strong> supported by Data 360. See <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_dc_editions.htm&amp;release=264.0.0&amp;type=5" title="Data 360 is available in several supported Salesforce editions. Some Data 360 features also require additional licenses.">Data 360 edition availability</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d68602e67">User Permission Set
            Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permission Set Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d68602e67 ">To refresh a data graph:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d68602e67 ">
            <p>Permission set: </p>
            <ul>
              <li>Data Cloud Architect</li>

            </ul>
          </td>

        </tr>
      </tbody>
    </table>

How you use Content Viewer depends on where you open it.

- In Service Console, service reps search for answers during a session or attach a source to a case. They read the content in Content Viewer without leaving Service Console.
- In Agentforce, when an answer includes a citation, the cited content opens in Content Viewer. Users see the agent's answer and a link to the cited source without leaving Agentforce.
- In Data 360, architects view their content and attachments. They verify that connectors ingested the content and attachments and that Data 360 harmonized them correctly.

## From Source to Content Viewer

Content Viewer shows content only after Data 360 harmonizes it. Ingestion happens when you connect Data 360 to a supported connector, which brings in structured or unstructured source content. Data 360 then normalizes and enriches the content into a consistent schema. This stage is called harmonization. Harmonization prepares the content for consistent use across supported experiences, such as Service Console and Agentforce citations.

Content moves through five stages: source content, ingestion, harmonization, harmonized content, and Content Viewer. Content Viewer doesn't ingest, harmonize, or configure content. It shows a file or article only when ingestion and harmonization succeed for all of it. If either fails on any part, even a single paragraph, the content is not harmonized.

![Diagram titled Content Processing Workflow that shows the process from ingesting source content to viewing it in the Content Viewer. Steps include finding the source content, ingesting it, harmonizing it, and then viewing the harmonized content in the Content Viewer.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/c360_a_content_viewer_overview.png)

## Content Viewer Features

Content Viewer includes features that help users locate, review, and assess harmonized content.

- **Choice of layout**. Choose how knowledge displays to users. Select the fields or layout to use, and choose a fallback layout for articles that don't match a configured Knowledge layout. Set up the layout when you create the Harmonization configuration.
- **AI-generated summary and Q&A**. View an AI-generated summary and questions and answers at the top of a document in Content Viewer. These features help users understand a document before they read the full content. To use them, create a Harmonization configuration with an unstructured content connector and enable Einstein generative AI.
- **Attachments and rich content**. Content Viewer renders images, inline content, and attachments that Data 360 ingests and harmonizes. For Salesforce Knowledge, select the attachments to harmonize when you create the Harmonization configuration.
- **Citations and highlighting**. Citations connect Agentforce responses and Service Console discussions to the content that supports them. When users open a citation, Content Viewer scrolls to and highlights the passage that supports the information. Highlighting helps users find relevant information without reading the entire document. For details, see [Granular Citations and Highlighting](https://help.salesforce.com/s/articleView?id=data.c360_a_content_viewer_citations_and_highlighting.htm&release=264.0.0&type=5 "Open the content behind an Agentforce response in Content Viewer, and go straight to the passage that supports the answer. This feature is currently available as beta and must be turned on in the feature manager. Currently, it is only available in Agentforce.").
- **Internal contents**. For documents with headings, Content Viewer lists the headings in a dedicated space separate from the main table of contents. Users can select a heading to go directly to that section. For example, a service agent can select "**Resolve Common Errors**" to scroll to the troubleshooting instructions in a long knowledge article. No configuration is required.
- **Internal links**. Content Viewer supports internal links in harmonized content. Internal links help users move between related sections of the same document. For example, an overview can link to a detailed procedure later in the document. No configuration is required.
- **Give feedback on content**. Anyone with access to Content Viewer can give feedback on the content they view. Feedback helps content owners identify content that is helpful, incomplete, or outdated. No configuration is required. For details, see [Manage Feedback](https://help.salesforce.com/s/articleView?id=data.c360_a_content_viewer_manage_feedback.htm&release=264.0.0&type=5 "Help authors improve documentation accuracy by reporting issues directly in Content Viewer. You can submit feedback on an entire article or highlight a specific section of text. Note that submitted feedback can't be edited or deleted.") .

- **[Content Types in the Content Viewer](https://help.salesforce.com/s/articleView?id=data.c360_a_content_viewer_content_types_in_the_content_viewer.htm&release=264.0.0&type=5)**  
    The Content Viewer shows harmonized Salesforce Knowledge articles, harmonized unstructured content, and supported PDFs. Layout, styling, and rich-content behavior differ from the original source.
- **[Ways to Open Content Viewer](https://help.salesforce.com/s/articleView?id=data.c360_a_content_viewer_ways_to_open_content_viewer.htm&release=264.0.0&type=5)**  
    Open harmonized Salesforce Knowledge and external content in Content Viewer from Data Explorer, Service Console, or Agentforce, without leaving your work. Content Viewer shows only harmonized content. Before you open it in Data Explorer, make sure Data 360 has ingested and harmonized your content.
- **[Content Viewer User Engagement Insights](https://help.salesforce.com/s/articleView?id=data.c360_a_content_viewer_user_engagement_insights.htm&release=264.0.0&type=5)**  
    When you enable content harmonization, Data 360 automatically starts collecting information about user interaction with the Content Viewer, providing you with insights to improve your content.
- **[Granular Citations and Highlighting](https://help.salesforce.com/s/articleView?id=data.c360_a_content_viewer_citations_and_highlighting.htm&release=264.0.0&type=5)**  
    Open the content behind an Agentforce response in Content Viewer, and go straight to the passage that supports the answer. This feature is currently available as beta and must be turned on in the feature manager. Currently, it is only available in Agentforce.
- **[Content Viewer Feedback](https://help.salesforce.com/s/articleView?id=data.c360_a_content_viewer_feedback.htm&release=264.0.0&type=5)**  
    Collect feedback from readers in Content Viewer so that content owners can find and fix content that is incomplete, outdated, or unclear. Readers know when content doesn't answer their question. Feedback gives your content owners that signal, so they can prioritize updates and spot cases where an Agentforce agent selected the wrong content. Signed-in users (not guests) can submit feedback on a whole article or on selected text in Content Viewer. Salesforce admins can then collect the feedback and route it to content authors.

#### See Also

- [_Salesforce Help_: Content and Knowledge Harmonization](https://help.salesforce.com/s/articleView?id=data.c360_a_harmonize_content_for_consistent_viewing.htm&release=264.0.0&type=5 "Use Harmonization to transform knowledge articles and unstructured content ingested into Data 360. Harmonization normalizes and enriches content, resulting in a single harmonized schema suited for consistent rendering in the Content Viewer. Access the viewer through Data 360's Data Explorer or in Service Cloud's Enterprise Knowledge component.")