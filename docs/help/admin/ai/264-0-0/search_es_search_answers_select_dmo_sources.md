---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fe20cdb4eae87542626786ae1b6d65451985009579a3a7a9fe8897ec32305acb
title: Select Data Model Objects as Sources for Search Answers
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/search_es_search_answers_select_dmo_sources.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.search_es_search_answers_select_dmo_sources.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 44e2a8ba42c27ddc63bd40d8447159f4afd6b58fd28769da35f5b9c05e944d2f
description: Specify Data Cloud data model objects (DMOs) and fields to use as sources for AI-generated Search Answers. Use Lightning App Builder to create a Lightning record page for each DMO so that users can see the source records for the AI-generated summaries.
products:
  - Cross Cloud
release: "264"
---
# Select Data Model Objects as Sources for Search Answers

Specify Data Cloud data model objects (DMOs) and fields to use as sources for AI-generated Search Answers. Use Lightning App Builder to create a Lightning record page for each DMO so that users can see the source records for the AI-generated summaries.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience with Lightning Knowledge and Data Cloud enabled. See <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_dc_editions.htm&amp;type=5&amp;language=en_US" target="_blank">Data Cloud edition availability</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="vertical-align:top;" id="d8184e60">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d8184e60 ">To use Search Manager and Data Cloud objects as sources:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d8184e60 ">
              <p>Customize Application</p>
              <p>View Setup</p>
              <p style="margin-bottom:0;">Data Cloud Admin</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d8184e60 ">To create and save Lightning pages in the Lightning App Builder:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d8184e60 ">Customize Application</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d8184e60 ">To access Data Cloud Setup:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d8184e60 ">System Administrator</td>

          </tr>
        </tbody>
      </table>

To search knowledge articles in orgs created after Spring ’25, map the knowledge articles to a DMO in Data Cloud and select the DMO as a source object for Search Answers. See [Sales and Service Bundle Data Mappings](https://help.salesforce.com/s/articleView?id=data.c360_a_sales_service_bundle_data_mappings.htm&type=5&language=en_US) and [Salesforce CRM: Knowledge Article Mapping](https://developer.salesforce.com/docs/atlas.en-us.c360a_api.meta/c360a_api/c360dm_crm_ka.htm).

You can choose up to 5 DMOs from the default data space to use as sources.

1. From Setup, in the Quick Find Box, enter Search Manager, and then select **Search Setup**.
2. Select **Manage Search Answers**.
3. In the Objects column, click a DMO, and then select **Include in Search Answers**.
4. Select the field to use as the title for citations in AI-generated answer cards.
5. Select additional text and long text fields to use as sources for the generated response.
    
    For example, select fields that contain the actual details for a response such as an information field. Fields with limited information such as date, picklists, numbers, or name fields do not provide adequate contextual information necessary for search answers.
6. Save your changes.

Next, use the Lightning App Builder to [create a Lightning record page](https://help.salesforce.com/s/articleView?id=platform.lightning_app_builder_customize_lex_pages.htm&language=en_US) for each DMO that you selected so that users can see source records for AI-generated responses. Use the Record Page type, and add the fields that you selected as sources for Search Answers to the page layout.

#### See Also

- [Get Relevant Search Answers](https://help.salesforce.com/s/articleView?id=ai.search_ai_search_answers.htm&release=264.0.0&type=5 "Resolve issues quickly and deflect cases with Einstein Search Answers, AI-Generated Search Answers, and AI-Generated Search Answers from Data Cloud sources. Enter a question or phrase in the global search bar, the Knowledge sidebar on the case console, or from Experience Cloud sites. Search Answers extracts the most relevant response or provides an AI-generated response from your knowledge or Data Cloud data model object (DMO) sources. Search Answers supports only English queries and searches only English language articles and DMO fields.")
- [Enable Search Answers or AI-Generated Search Answers](https://help.salesforce.com/s/articleView?id=ai.search_es_enable_search_answers.htm&release=264.0.0&type=5 "Search Answers gets the most relevant snippets from your data sources, and AI-generated Search Answers uses knowledge articles and other sources to generate tailored responses to user questions. Search Answers supports only English queries and searches English-only knowledge articles or Data Cloud data model object (DMO) fields.")
- [Search Answers Requirements and Considerations](https://help.salesforce.com/s/articleView?id=ai.search_ai_search_answers_ref.htm&release=264.0.0&type=5 "Standard Search Answers, AI-Generated Search Answers, and AI-Generated Search Answers from Data Cloud sources have different requirements and capabilities.")
- [Use Case: Make Your Knowledge Articles Available in Einstein AI-Generated Search Answers](https://help.salesforce.com/s/articleView?id=ai.search_ai_generated_answers_dmos_example.htm&release=264.0.0&type=5 "Provide relevant search results by making your knowledge articles available in Einstein AI-Generated Search Answers. Use the Service Cloud data kit to map your knowledge articles to a Data Cloud DMO. By selecting the DMO as a source object for Search Answers, service agents can quickly find answers to customer questions.")