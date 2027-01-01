---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f9a09fe90f551288d272a9ea0106a75f0edcefb71cbcc2cd21c4be7353f619bb
title: Troubleshoot Knowledge in Service Assistant
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/sp_test_knowledge.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.sp_test_knowledge.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b951e857aac030df24ee68a4698408cc58975e154ec9a1d7b18a6a679de891c2
description: Check your data library configuration and complete troubleshooting steps for grounding Service Assistant in knowledge.
products:
  - Service Cloud
  - Service Intelligence
release: "264"
---
# Troubleshoot Knowledge in Service Assistant

Check your data library configuration and complete troubleshooting steps for grounding Service Assistant in knowledge.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.einstein_service_intro.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

When you don’t see any knowledge articles cited in your service plan, the cited articles aren’t relevant, or you see the listed general error messages, take the general knowledge troubleshooting steps.

If the general troubleshooting steps don’t resolve your issue, or you see the targeted error messages, try the more targeted troubleshooting tests. The targeted error messages indicate that there’s a technical error with your retriever. We guide you through performing a general check of your retriever and rebuilding your search index.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_intelligence-264-0-0-production-enus/df6f539c-b2f1-454f-96c8-c132a9005e49/images/icon_note.png)

Note When you evaluate knowledge-grounded service plans, not every detail from your articles appears in the plan, including full ordered procedures. Service Assistant summarizes content for succinct resolution guidance. Your exact step-by-step articles aren’t surfaced direclty in service plans. Procedural steps may be omitted, condensed, or combined into a single step

## Knowledge Grounding Error Messages

General Error Messages

- Something went wrong while creating a plan. Ask your Salesforce Admin to review the data library configuration.
- We couldn't show any sources. Ask your Salesforce admin for help.
- I couldn't find any sources to cite. Ask your Salesforce admin to check the data library configuration.
- Check your data library configuration.

Targeted Error Messages

- I couldn't find any sources to cite. Try redrafting the service plan. If the issue continues, ask your Salesforce admin to contact Salesforce Customer Support for help with the data library retriever.
- "I couldn't find any sources to cite. Ask your Salesforce admin to contact Salesforce Customer Support for help with the data library retriever.

## General Knowledge Troubleshooting

Check the Data Library

When you see any error message that indicates an issue with the data library or to check the data library, go to the Agentforce Builder and check that your data library is active.

- If it isn’t active and doesn’t show a ready status, rebuild the search index and retriever.
- If it is active and in a ready status, remove data library and then add it back to the agent.

Check Permissions and Data Access

- Confirm that your agent is activated.
- Confirm all users have the correct custom permissions for knowledge grounding. See [Knowledge Grounding Best Practices and Permissions](https://help.salesforce.com/s/articleView?id=service.sp_knowledge_practices.htm&type=5&language=en_US). Specifically, check that the ServicePlanner User (agent user) has the Data 360 User permission set and that the user has access to any customer record types, fields, and data categories.
- Confirm that the admin, service reps, and the ServicePlanner User have access to the default data space on their permission sets. Generally, only the Service Assistant admin needs access to the default data space with the Data Cloud Architect permission set. However, providing service reps access to the default data space is recommended when your knowledge articles aren't included in your drafted plans or you experience any errors drafting service plans with knowledge grounding. You can grant default data space access through either the knowledge custom permission sets or the standard Service Assistant permission sets. See [Default Data Space Access](https://help.salesforce.com/s/articleView?id=data.c360_a_data_spaces_associate_perm_sets.htm&type=5&language=en_US).

Check Your Data Library Setup

- Make sure you have Show Sources enabled in your data library configuration. Keep in mind that the Sources section show in a service plan based on whether Show Sources is enabled in your data library when the service plan is generated, not when you view it. If Show Sources isn't enabled during plan generation, the Sources section doesn't appear regardless if you later enable Show Sources. If you have existing service plans before Show Source is enabled, the Source sections won’t show.
- Make sure your articles are published and publicly available. Knowledge articles that are publicly available have `IsVisibleInPkb` set to `True`.
- Double-check your data category settings and access. Ensure that your data categories are visible and any data categories set for your knowledge articles match the data category filtering set in the Knowledge tab of your data library.
- Review your articles to ensure the structure and format match the identifying and content fields you've set in your data library. Identifying fields are used to search your knowledge base to find relevant articles that match the case details. Content fields are used to extract key information from the knowledge articles to create plan steps.
    - Identifying fields only support TEXT (String) and TEXT AREA field types.
    - Identifying fields are limited to 255 characters, which keeps content within the 512 token limit and results in faster data library build times. TEXT AREA fields cause the library to take longer to build.
    - For identifying fields, select fields that provide a concise summary of the article. You must select two fields. We recommend one field as Title and the other as either Summary or Question.
    - Avoid setting Rich Text Area fields as identifying fields. The HTML markup isn't stripped and it can reduce the quality of results.
    - For content fields, select the fields that have the most content, like Answer and Detail.
    - If you use custom knowledge fields in your configuration, confirm that the ServicePlanner User has access to those fields.

Perform a Review of Your Knowledge Articles

The inclusion of knowledge articles in service plans depends on how your articles are written and structured. Always review your knowledge articles before creating a data library to make sure that they:

- Have clear and specific titles and summaries.
- Are well-organized, specific, detailed, and easily parsed according to the guidelines provided in [Prepare Source Content](https://help.salesforce.com/s/articleView?id=ai.data_library_prepare.htm&language=en_US&type=5).
- Are up-to-date, including that any assigned data categories are correct.
- Don't contain information that conflicts with the subagents you create for Service Assistant.
- Don't include duplicate or conflicting information.
- Include a summary that briefly describes each article and its scope. A clear summary improves search results.

While a comprehensive review isn't always feasible for companies with large knowledge bases, we recommend that you evaluate the Titles and Summaries of the articles you expect to show in service plans. While updating these fields can also be difficult at scale, they’re important for the search and retrieval of relevant knowledge articles.

Review the Case Content

- Review the case subject, description, and fields set in your Service AI Grounding configuration to confirm there's enough information in each field and that the information is relevant to the knowledge articles you expect to show. Make sure that the information doesn't conflict with the knowledge articles you expect to show.
- Review the case comments, case emails, and case feed if you've selected those as grounding sources. Make sure there is relevant information and the information doesn't conflict with the knowledge articles you expect to show.

## Targeted Knowledge Troubleshooting

After the general setup check, run troubleshooting tests to investigate which articles Service Assistant references to create plan steps. If you find that the right articles aren’t referenced in a plan as indicated in the Sources section of the component, first confirm your retriever is active and then rebuild the search index. Afterward, you can use the Query Editor to investigate which articles are referenced by Service Assistant and their relevance scores.

### Check Your Retriever and Rebuild Your Search Index

When you create an Agentforce Data Library, a search index is created to break down your Knowledge base into chunks of information. A data retriever is also created to search through the chunks and add your knowledge content as steps in a service plan. This test requires you to confirm that your retriever is active and rebuild your search index to sync your data library with the latest information in your knowledge base. We recommend rebuilding your search index when you add, modify, or remove knowledge articles.

1. From the App Launcher, enter and select **Einstein Studio**.
2. Select the name of the retriever for your knowledge data library. The retriever name is the same name as your data library name.
3. From the retriever detail page, confirm that your retriever is active. If it’s not active, contact Salesforce customer support.
4. From the App Launcher, enter and select Data Cloud.
5. From the Data Cloud app, go to the Search Index page and then select the name of your search index for your knowledge data library. The name of your search index is the same as your data library.
6. From the search index detail page, rebuild the index. The rebuild time is based on the amount of articles in your data library.

![Data library knowledge settings](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_intelligence-264-0-0-production-enus/df6f539c-b2f1-454f-96c8-c132a9005e49/support_intelligence/images/service_planner/sp_test_knowledge_index.png)

After the rebuild is complete, refresh your Case record page and then draft and evaluate several service plans by making any edits to the Subject or Description fields. Confirm that the plan steps reference information from your knowledge articles and whether the information is relevant based on the Case details.

### Check Knowledge Retrieval

This test requires using the Data Cloud Query Editor to review what information from your articles is pulled into a service plan based on the content fields set in your data library.

For example, here’s a data library with Answer, Detail, and Summary content fields set. In a service plan, it’s possible that you sometimes see that the steps aren’t relevant based on the case details or the articles cited as sources in the plan aren’t relevant. To check what information is chosen, use the Data Cloud Query Editor to examine what parts of your knowledge content Service Assistant is sourcing and pulling into the service plan.

![Data library knowledge fields](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_intelligence-264-0-0-production-enus/df6f539c-b2f1-454f-96c8-c132a9005e49/support_intelligence/images/service_planner/sp_test_knowledge_fields.png)

1. From the Data Cloud app, [create a workspace in the Query Editor](https://help.salesforce.com/s/articleView?id=data.c360_a_query_editor_create_workspace.htm&type=5&language=en_US).
2. Go to the Data Model Object tab and then click + to open a new tab.
    
    ![Query editor](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_intelligence-264-0-0-production-enus/df6f539c-b2f1-454f-96c8-c132a9005e49/support_intelligence/images/service_planner/sp_test_knowledge_query_editor.png)
3. In the query editor, enter this query.
    
    ```
    SELECT
        v.Hybrid_score__c AS Score,
        c.Chunk__c AS Chunk,
        c.SourceRecordId__c AS SourceRecordId,
        c.DataSource__c AS DataSource,
        c.DataSourceObject__c AS DataSourceObject
    FROM
        hybrid_search(
            TABLE(KA_My_ADL_1754515206370_index__dlm),
            'TV',
            'KnowledgePublicationStatus__c = ''Online''
             AND DataSource__c IN (
                 ''ssot__URL__c'',
                 ''Detail_c__c'',
                 ''Answer_c__c'',
                 ''Question_c__c''
             )',
            30
        ) v
    INNER JOIN KA_My_ADL_1754515206370_chunk__dlm c
        ON c.RecordId__c = v.RecordId__c
    INNER JOIN ssot__KnowledgeArticleVersion__dlm kav
        ON c.SourceRecordId__c = kav.ssot__Id__c
    ORDER BY Score DESC
    LIMIT 10;
    ```
4. Edit the query with these modifications.
    
    1. Replace `KA_My_ADL_1754515206370_index__dlm` and `KA_My_ADL_1754515206370_chunk__dlm` with the name of your index and chunk DMOs for your data library. You can find these names in the DMO list in the left-hand panel.
    2. Replace ‘TV’ with a search term for your articles.
    3. Replace the fields listed in `DataSource__c (''ssot__URL__c'',''Detail_c__c'',''Answer_c__c'',''Question_c__c'')` with the identifying and content fields you set in your data library. Data 360 adds an extra `__c` to custom fields. Make sure your custom fields have an extra `__c` at the end of the name.
    
    Here’s an example query with the required edits highlighted.
    
    ![Edited query example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_intelligence-264-0-0-production-enus/df6f539c-b2f1-454f-96c8-c132a9005e49/support_intelligence/images/service_planner/sp_test_knowledge_query_ex.png)
5. Run the query and review your results.

Here are example results. The chunks of information referenced in the search index by Service Assistant are from the Detail field. The Answer and Summary fields aren’t referenced. In this case, review the articles included in your library to verify that they have these fields completed and that the information is clear and specific.

![Query result example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_intelligence-264-0-0-production-enus/df6f539c-b2f1-454f-96c8-c132a9005e49/support_intelligence/images/service_planner/sp_test_knowledge_query_results.png)