---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 44dc9551061a9b7e191a46504d9ce7fe2cb817b389edf7c0bf7cbaef091813b4
title: Ways to Open Content Viewer
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_content_viewer_ways_to_open_content_viewer.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_content_viewer_ways_to_open_content_viewer.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d5eed8a19dc7ece87e1a830a89f5825bdd032901e4dfdac8c77e3b68e012bd1d
description: Open harmonized Salesforce Knowledge and external content in Content Viewer from Data Explorer, Service Console, or Agentforce, without leaving your work. Content Viewer shows only harmonized content. Before you open it in Data Explorer, make sure Data 360 has ingested and harmonized your content.
products:
  - Data 360
release: "264"
---
# Ways to Open Content Viewer

Open harmonized Salesforce Knowledge and external content in Content Viewer from Data Explorer, Service Console, or Agentforce, without leaving your work. Content Viewer shows only harmonized content. Before you open it in Data Explorer, make sure Data 360 has ingested and harmonized your content.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>All Editions</strong> supported by Data 360. See <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_dc_editions.htm&amp;release=264.0.0&amp;type=5" title="Data 360 is available in several supported Salesforce editions. Some Data 360 features also require additional licenses.">Data 360 edition availability</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d202522e67">User Permission Set
            Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permission Set Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d202522e67 ">To refresh a data graph:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d202522e67 ">
            <p>Permission set: </p>
            <ul>
              <li>Data Cloud Architect</li>

            </ul>
          </td>

        </tr>
      </tbody>
    </table>

## Content Viewer in Data Explorer

Data 360 admins can preview a harmonized content record to verify that connectors ingested and harmonized the content correctly. For the steps, see [Verify Content Rendering in Data Explorer](https://help.salesforce.com/s/articleView?id=data.c360_a_content_viewer_verify_content_rendering_in_data_explorer.htm&release=264.0.0&type=5 "Preview harmonized content in Content Viewer to verify that Data 360 ingested and harmonized it correctly.").

![The Data Explorer Objects page showing the Apex\_pay\_enrichments data lake object in the default data space. A table lists rows with a View link, Content ID, Content Type, and Data Source columns.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/c360_a_content_viewer_in_data_explorer.png)

## Content Viewer in Service Console

Service agents can read harmonized Salesforce Knowledge in Content Viewer without leaving a case. For setup and usage information, see [Get Started with Enterprise Knowledge](https://help.salesforce.com/s/articleView?id=service.knowledge_ek_about.htm&language=en_US).

![The Content Viewer in the Service Console showing an article titled Legal Business Name Change Playbook. The article body appears on the left, with an In this article table of contents on the right.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/c360_a_content_viewer_service_console.png)

## Content Viewer in Agentforce

Use Content Viewer in Agentforce so users can see the source which the agent used to answer their question. Build trust with your AI responses by adding [citations](https://help.salesforce.com/s/articleView?id=ai.generative_ai_trust_citations.htm&language=en_US) to Agentforce. See [Show Sources When Using Answer Questions with Knowledge Standard Action](https://help.salesforce.com/s/articleView?id=ai.generative_ai_trust_show_citations_for_answer_questions_with_knowledge_action.htm&language=en_US) for more information.

![The Conversation Preview in Agentforce Builder. An agent response about Honda home charging solutions includes numbered citations 1 and 2 in the text. A Sources (2) list below the response links to the Honda EV Charging Solutions and Home Charging Station FAQ Knowledge articles.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/c360_a_content_viewer_agentforce_citations.png)

- **[Verify Content Rendering in Data Explorer](https://help.salesforce.com/s/articleView?id=data.c360_a_content_viewer_verify_content_rendering_in_data_explorer.htm&release=264.0.0&type=5)**  
    Preview harmonized content in Content Viewer to verify that Data 360 ingested and harmonized it correctly.

#### See Also

- [_Salesforce Help_: Content and Knowledge Harmonization](https://help.salesforce.com/s/articleView?id=data.c360_a_harmonize_content_for_consistent_viewing.htm&release=264.0.0&type=5 "Use Harmonization to transform knowledge articles and unstructured content ingested into Data 360. Harmonization normalizes and enriches content, resulting in a single harmonized schema suited for consistent rendering in the Content Viewer. Access the viewer through Data 360's Data Explorer or in Service Cloud's Enterprise Knowledge component.")
- [_Salesforce Help_: Get Started with Enterprise Knowledge (Beta)](https://help.salesforce.com/s/articleView?id=service.knowledge_ek_about.htm&language=en_US)