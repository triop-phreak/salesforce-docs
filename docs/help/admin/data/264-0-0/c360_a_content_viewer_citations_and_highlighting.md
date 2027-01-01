---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c84899b1b3179bb5965a7ae6a847af1c3449298e6463bf83fbea1d03855f9034
title: Granular Citations and Highlighting
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_content_viewer_citations_and_highlighting.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_content_viewer_citations_and_highlighting.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d69cc4a4472660cfe7b02e1f19c65d8935e4a12255fbc9d7e303b173429b32bd
description: Open the content behind an Agentforce response in Content Viewer, and go straight to the passage that supports the answer. This feature is currently available as beta and must be turned on in the feature manager. Currently, it is only available in Agentforce.
products:
  - Data 360
release: "264"
---
# Granular Citations and Highlighting

Open the content behind an Agentforce response in Content Viewer, and go straight to the passage that supports the answer. This feature is currently available as beta and must be turned on in the feature manager. Currently, it is only available in Agentforce.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>All Editions</strong> supported by Data 360. See <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_dc_editions.htm&amp;release=264.0.0&amp;type=5" title="Data 360 is available in several supported Salesforce editions. Some Data 360 features also require additional licenses.">Data 360 edition availability</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d22444e67">User Permission Set
            Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permission Set Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d22444e67 ">To view Data Cloud Data Explorer Content</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d22444e67 ">
            <p>Permission set: </p>
            <ul>
              <li>Data Cloud Architect</li>

            </ul>
          </td>

        </tr>
      </tbody>
    </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/images/icon_note.png)

Note Granular Citations is a pilot or beta service that is subject to the Beta Services Terms at [Agreements - Salesforce.com](https://www.salesforce.com/company/legal/agreements/) or a written Unified Pilot Agreement if executed by Customer, and applicable terms in the [Product Terms Directory](https://ptd.salesforce.com/). Use of this pilot or beta service is at the Customer's sole discretion.

Users can check an agent's answer against its source without reading the whole document. Admins can confirm that an agent bases its answers on the right content.

## Granular Citations and Highlighting in Action

A citation links an Agentforce response to the harmonized content that supports it. When a user selects the citation, Content Viewer opens the document, scrolls to the first relevant passage, and highlights it.

For example, a user asks Agentforce about the company's refund policy. The response includes a citation to the policy document. When the user selects the citation, Content Viewer opens the document and highlights the passage that states the refund terms.

**Example: Granular Citations and Highlighting**

![The Content Viewer showing a cited passage highlighted in the Refund & Cancellation Policy article. The highlight covers the Refund Processing Times heading, the introductory text, and a table that lists financial institutions, processing times, and notes.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/c360_a_content_viewer_citation_highlihght.png)

## Requirements and Considerations

Citations and highlighting need harmonized content, a search index on the harmonized object, and a retriever with citations enabled. For setup, see [Create an Individual Retriever](https://help.salesforce.com/s/articleView?id=data.c360_a_ai_retriever_create.htm&language=en_US).

Take the items into consideration before you begin:

- - Highlighting is best effort. Content Viewer highlights a passage only when the text in the retrieved chunk matches the rendered content.
    - Highlighting isn't available for enriched or prepended chunks.
    - PDF highlighting and PDF parser support have limitations.

- **[Enable and Verify Citations and Highlighting](https://help.salesforce.com/s/articleView?id=data.c360_a_content_viewer_use_and_verify_citations_and_highlighting.htm&release=264.0.0&type=5)**  
    To use citations and highlighting in Agentforce the feature must be turned on and Agentforce must have access to content that contains the answers to your user’s questions.

#### See Also

- [_Salesforce Help_: Build Trust in AI Responses with Citations](https://help.salesforce.com/s/articleView?id=ai.generative_ai_trust_citations.htm&language=en_US)