---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9b82bcfae2b6f61e2d823165d87f99398418cdce2d42b34861416dab688d6604
title: Enable and Verify Citations and Highlighting
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_content_viewer_use_and_verify_citations_and_highlighting.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_content_viewer_use_and_verify_citations_and_highlighting.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2ae7ee94f354c1a0d9ae026446223205153caf3111ded83028a57ce9ed1be648
description: To use citations and highlighting in Agentforce the feature must be turned on and Agentforce must have access to content that contains the answers to your user’s questions.
products:
  - Data 360
release: "264"
---
# Enable and Verify Citations and Highlighting

To use citations and highlighting in Agentforce the feature must be turned on and Agentforce must have access to content that contains the answers to your user’s questions.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>All Editions</strong> supported by Data 360. See <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_dc_editions.htm&amp;release=264.0.0&amp;type=5" title="Data 360 is available in several supported Salesforce editions. Some Data 360 features also require additional licenses.">Data 360 edition availability</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d197533e71">User Permission Set Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permission Set Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d197533e71 ">To turn on citations and to create a connection </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d197533e71 ">
              <p>Permission set: </p>
              <ul>
                <li>Data Cloud Architect</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permission Set Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d197533e71 ">To ingest content and to verify citations</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d197533e71 ">
              <p>Permission set: </p>
              <ul>
                <li>Data Cloud User</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

#### See Also

- [_Salesforce Help_: Show Sources When Using Answer Questions with Knowledge Standard Action](https://help.salesforce.com/s/articleView?id=ai.generative_ai_trust_show_citations_for_answer_questions_with_knowledge_action.htm&language=en_US)
- [_Salesforce Help_: Content Harmonization Known Limitations](https://help.salesforce.com/s/articleView?id=data.c360_a_content_harmonization_known_limitations.htm&release=264.0.0&type=5 "Certain functionalities aren't available for content harmonization. Keep these limitations in mind while harmonizing content and viewing it on the Content Viewer.")

## Prepare Agentforce for Granular Citations and Highlighting

1. Citations and highlighting are beta features. To use them, turn them on in the feature manager.
    1. Go to **Setup**.⁠
    2. In the Quick Find box, enter **Data Cloud Setup** and open the setup page.
    3. Under Feature Management, click **Feature Manager**.
    4. Search for **Increase Trust in Grounding AI Responses with Citations for Unstructured Data** and turn it on.
2. Ingest content into Data 360 and ground Agentforce on this data so it can be used to answer questions.
3. Verify content ingested correctly.

## Verify Citations and Highlighting are Working

Verify that your Agentforce responses link to the right source and that Content Viewer highlights the supporting passage. Note: Citations and highlighting are a beta feature, and they're available in Agentforce only.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/images/icon_note.png)

Note Granular Citations is a pilot or beta service that is subject to the Beta Services Terms at [Agreements - Salesforce.com](https://www.salesforce.com/company/legal/agreements/) or a written Unified Pilot Agreement if executed by Customer, and applicable terms in the [Product Terms Directory](https://ptd.salesforce.com/). Use of this pilot or beta service is at the Customer's sole discretion.

**Before You Begin**

Make sure that you've done the following:

- [Harmonized](https://help.salesforce.com/s/articleView?id=data.c360_a_harmonize_content_for_consistent_viewing.htm&type=5&language=en_US) the content. See [Content Harmonization Known Limitations](https://help.salesforce.com/s/articleView?id=data.c360_a_content_harmonization_known_limitations.htm&type=5&language=en_US) for the current limitations or [Troubleshooting](https://help.salesforce.com/s/articleView?id=data.c360_a_content_harmonization_troubleshooting_guide.htm&language=en_US&type=5).
- Built a search index on the harmonized object. See [Create a Search Index Configuration with Easy Setup](https://help.salesforce.com/s/articleView?id=data.c360_a_search_index_easy_setup_search_index.htm&type=5&language=en_US).
- Created a retriever and enabled citations in its configuration. See [Create an Individual Retriever](https://help.salesforce.com/s/articleView?id=data.c360_a_ai_retriever_create.htm&type=5&language=en_US) and [Configure Retriever Citations](https://help.salesforce.com/s/articleView?id=data.c360_a_ai_citations_retriever.htm&type=5&language=en_US).
- Enabled Granular Citations in Feature Manager.

1. As a registered user, ask the agent a question that your harmonized content answers.
2. In the agent's response, select the citation.
3. In Content Viewer, verify that the viewer scrolls to the relevant section and highlights the passage that answers the question.

If the passage isn't highlighted, see the considerations in [Granular Citations and Highlighting](https://help.salesforce.com/s/articleView?id=data.c360_a_content_viewer_citations_and_highlighting.htm&release=264.0.0&type=5 "Open the content behind an Agentforce response in Content Viewer, and go straight to the passage that supports the answer. This feature is currently available as beta and must be turned on in the feature manager. Currently, it is only available in Agentforce.").