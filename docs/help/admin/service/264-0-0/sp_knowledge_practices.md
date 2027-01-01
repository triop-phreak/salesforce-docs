---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b4afd273ae83dcd26de9567164fb333ae8b0e8a433b997d72290da69fb3baad7
title: Best Practices for Grounding Service Assistant in Knowledge
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/sp_knowledge_practices.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.sp_knowledge_practices.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 67c4f108613646cfc0d350675a0bce6ccce33fc4e37910e492147efa0b5271ee
description: Review required permissions, data library setup guidelines, and considerations for grounding Service Assistant in your knowledge articles.
products:
  - Service Cloud
  - Service Intelligence
release: "264"
---
# Best Practices for Grounding Service Assistant in Knowledge

Review required permissions, data library setup guidelines, and considerations for grounding Service Assistant in your knowledge articles.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.einstein_service_intro.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_intelligence-264-0-0-production-enus/df6f539c-b2f1-454f-96c8-c132a9005e49/images/icon_note.png)

Note

- This section contains reference guidance for knowledge grounding. Setup and testing guidance is provided in [Set Up Knowledge Grounding (Optional)](https://help.salesforce.com/s/articleView?id=service.sp_ka_setup.htm&release=264.0.0&type=5 "Ground service plans in your knowledge base with Agentforce Data Libraries."). Additional testing and troubleshooting guidance is provided in [Troubleshoot Knowledge](https://help.salesforce.com/s/articleView?id=service.sp_test_knowledge.htm&type=5&language=en_US).
- Beginning in April 2026, agent topics are now called subagents. There are no changes to functionality. During this transition, you might see a mix of the new and previous terms in our documentation. See [Topics Are Now Subagents](https://help.salesforce.com/s/articleView?id=release-notes.rn_einstein_agentforce_subagent_new_name.htm&release=260&type=5&language=en_US).

- [Knowledge Permissions](https://help.salesforce.com/s/articleView?id=service.sp_knowledge_practices.htm&release=264.0.0&type=5)
- [Knowledge Content Guidelines](https://help.salesforce.com/s/articleView?id=service.sp_knowledge_practices.htm&release=264.0.0&type=5)
- [Data Libraries Setup Guidelines](https://help.salesforce.com/s/articleView?id=service.sp_knowledge_practices.htm&release=264.0.0&type=5)
- [Additional Guidelines and Considerations](https://help.salesforce.com/s/articleView?id=service.sp_knowledge_practices.htm&release=264.0.0&type=5)

Watch this video to learn the key details and best practices for grounding Service Assistant in your knowledge articles. We also recommend reviewing [Service Assistant Topic Strategy](https://help.salesforce.com/s/articleView?id=service.sp_topics_strategy.htm&type=5&language=en_US) to learn how to best optimize your topics when using knowledge grounding. To open the video in full screen, click [here](https://salesforce.vidyard.com/watch/U3mc9MZqNPPHy3vu2LeELc).

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_intelligence-264-0-0-production-enus/df6f539c-b2f1-454f-96c8-c132a9005e49/images/icon_note.png)

Note You can't ground Service Assistant in your knowledge base if you use Unified Knowledge or Enterprise Knowledge. Only Salesforce Knowledge is supported.

## Knowledge Permissions

Grounding Service Assistant in your knowledge base through Agentforce Data Libraries requires custom permissions for setting up, accessing, and viewing knowledge content in a service plan. The custom permissions are in addition to the [mandatory Service Assistant permissions](https://help.salesforce.com/s/articleView?id=service.sp_ground_data.htm&type=5&language=en_US).

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:13.793103448275861%">
          <col style="width:17.24137931034483%">
          <col style="width:68.96551724137932%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d10070e144">Persona</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d10070e147">User License</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d10070e150">Required Permissions</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Persona" class="slds-cell-wrap" style="vertical-align:top;" headers="d10070e144 ">Service Assistant Admin</td>

            <td data-label="User License" class="slds-cell-wrap" style="vertical-align:top;" headers="d10070e147 ">Salesforce</td>

            <td data-label="Required Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d10070e150 ">
              <ul>
                <li>Knowledge User is enabled on your user record</li>

                <li>Data Cloud Architect permission set*</li>

              </ul>
              <p style="margin-bottom:0;">*Requires access to your default data space. See <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_data_spaces_associate_perm_sets.htm&amp;language=en_US&amp;type=5" target="_blank">Associate a Permission Set with a Data
                  Space</a>.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Persona" class="slds-cell-wrap" style="vertical-align:top;" headers="d10070e144 ">Service Rep</td>

            <td data-label="User License" class="slds-cell-wrap" style="vertical-align:top;" headers="d10070e147 ">Salesforce</td>

            <td data-label="Required Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d10070e150 ">
              <p>Recommended custom permission set name: Service Rep Knowledge Access</p>
              <p>Permissions to include:</p>
              <ul>
                <li>Knowledge object permissions: Read, View All Records, View All Fields</li>

                <li>App permission: Allow View Knowledge</li>

              </ul>
              <p style="margin-bottom:0;">The custom permission set lets reps view knowledge content included in drafted
                service plans.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Persona" class="slds-cell-wrap" style="vertical-align:top;" headers="d10070e144 ">ServicePlanner User</td>

            <td data-label="User License" class="slds-cell-wrap" style="vertical-align:top;" headers="d10070e147 ">Einstein Agent</td>

            <td data-label="Required Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d10070e150 ">
              <p>Recommended custom permission set name: Agent Knowledge Access</p>
              <p>Permissions to include:</p>
              <ul>
                <li>App permission: Allow View Knowledge</li>

                <li>Knowledge object permissions: Read, View All Records, View All Fields. Grant
                  access to any custom Knowledge record types.</li>

                <li>Data Category Visibility: Grant access to the data categories that are
                  assigned to your knowledge articles.</li>

              </ul>
              <p style="margin-bottom:0;">The custom permission set grants Service Assistant access to your knowledge
                content so it can add the content to service plans.</p>
            </td>

          </tr>
        </tbody>
      </table>

## Knowledge Content Guidelines

The data library you create for Service Assistant references only published knowledge articles, which can be internal or public. Your published articles must be precise and tailored to your company's policies. We highly recommend reviewing your articles before you create a data library so that information is effectively retrieved and added to service plans. We recommend that your articles:

- Have clear and specific titles and summaries.
- Are well-organized, specific, detailed, and easily parsed according to the guidelines provided in [Prepare Source Content](https://help.salesforce.com/s/articleView?id=ai.data_library_prepare.htm&language=en_US).
- Are up-to-date and contain the latest information, including confirming that any assigned data categories are correct.
- Don't contain information that conflicts with the subagents you create for Service Assistant.
- Don't duplicate or contradict information found in other articles.

Also, to best optimize your knowledge articles for AI, we recommend reviewing these additional Salesforce best practices.

- Salesforce blog: [10 Ways To Prep Your Knowledge Base for AI Grounding](https://www.salesforce.com/blog/ai-grounding/?_ga=2.6589489.2092108767.1740507446-1123133898.1740507446&_gl=1*hpu5dl*_ga*MTEyMzEzMzg5OC4xNzQwNTA3NDQ2*_ga_H6M98GGB18*MTc0MDUyNzE2NC4yLjEuMTc0MDUyNzM1Mi4wLjAuMA..*_gcl_au*OTcwNDEwNjA1LjE3NDA1MDc0NDY.)
- Trailhead: [Optimize Knowledge Content for Large Language Models](https://trailhead.salesforce.com/content/learn/modules/knowledge-grounding-for-ai-quick-look/optimize-knowledge-content-for-large-language-models)

We know a comprehensive review isn't always feasible for companies with large knowledge bases. If a full audit isn't possible, prioritize evaluating the Titles and Summaries of the articles you expect to use for your defined Service Assistant use cases. While updating these fields can also be difficult at scale, they play an important role when you set your data library configuration. See the following section.

## Data Libraries Setup Guidelines

When you set up a data library, you choose a data source for grounding: Knowledge, File Uploads, Custom Retriever, or Web Search. Service Assistant supports all of these data sources. These guidelines cover Knowledge. Then you set two field-level settings that tell Service Assistant what information to look for in your knowledge articles: identifying fields and content fields.

Identifying fields help Service Assistant optimize its search of your entire knowledge base to retrieve the articles that are most relevant for the given case and assigned subagent. In Service Assistant, you configure two identifying fields: one must be Title, and we recommend Summary or Question for the second. Together they give Service Assistant a clear overview so it can find articles that match the case details and assigned subagent.

After relevant articles are retrieved, Service Assistant uses the content fields to determine what information within the retrieved knowledge articles is relevant to include as steps in a service plan. We recommend selecting content fields that contain the most information, such as Answer and Detail.

Follow these guidelines for configuring identifying and content fields in Service Assistant. An example setup follows.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:20%">
          <col style="width:40%">
          <col style="width:40%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d10070e338">Field type</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d10070e341">Recommended Configuration</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d10070e344">Details</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Field type" class="slds-cell-wrap" style="vertical-align:top;" headers="d10070e338 ">Identifying</td>

            <td data-label="Recommended Configuration" class="slds-cell-wrap" style="vertical-align:top;" headers="d10070e341 ">
              <p>Service Assistant supports two identifying fields. One must be Title and we
                recommend setting the other to Summary or Question.</p>
              <p style="margin-bottom:0;">Choose fields that provide clear, concise summaries of the general context of each
                article.</p>
            </td>

            <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d10070e344 ">
              <p>Identifying fields help Service Assistant find, sort, and group knowledge
                articles relevant to the case and its assigned subagent. Fields like Title, Summary,
                and Question often contain key identifying information.</p>
              <p>Identifying fields support only String (Text) and Text Area field types.</p>
              <ul>
                <li>We recommend selecting Text fields as identifying fields because Text fields
                  are limited to 255 characters, which results in faster ADL build times. </li>

                <li>Avoid setting Rich Text fields, like Answer, as identifying fields. The HTML
                  markup reduces the quality of search and retrieval. </li>

                <li>Text Area fields work but can slow down ADL build times.</li>

              </ul>
              <p>If your articles don't meet these requirements, or if no identifying information
                is found, Service Assistant relies on information from subagents and instructions
                to propose steps in the plan. </p>
              <p style="margin-bottom:0;">If your instructions don't contain enough detail, Service Assistant is more likely
                to suggest its own steps that aren't grounded in your data sources, which are
                indicated with a *. See an example in the Additional Guidelines and Considerations
                section.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field type" class="slds-cell-wrap" style="vertical-align:top;" headers="d10070e338 ">Content</td>

            <td data-label="Recommended Configuration" class="slds-cell-wrap" style="vertical-align:top;" headers="d10070e341 ">
              <p>Given the case types you're using Service Assistant for, select the fields that
                contain guidance and task information. This information is used with your subagents
                and instructions to create a tailored service plan with specific, actionable
                guidance.</p>
              <p style="margin-bottom:0;">Recommended content fields are Answer, Detail, and any custom fields you have.
                These fields typically contain information about procedural and troubleshooting
                steps and FAQs.</p>
            </td>

            <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d10070e344 ">
              <p style="margin-bottom:0;">If the information in the content fields isn't determined to be relevant for the
                case, Service Assistant uses the information in the identifying fields with your
                subagent instructions to propose steps in the plan. This typically occurs when
                knowledge content lacks quality information.</p>
            </td>

          </tr>
        </tbody>
      </table>

![Service Assistant data library setup example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_intelligence-264-0-0-production-enus/df6f539c-b2f1-454f-96c8-c132a9005e49/support_intelligence/images/service_planner/sp_adl_example.png)

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_intelligence-264-0-0-production-enus/df6f539c-b2f1-454f-96c8-c132a9005e49/images/icon_note.png)

Note You can configure the Knowledge Settings tab to your preference. If you set data category filter conditions, confirm that your articles are assigned the categories you've selected, and grant the ServicePlanner User (agent user) access to your data categories.

## Additional Guidelines and Considerations

**General Considerations**

- Not all steps and information found in the article are always included in the service plan. The detail and amount of information included in the plan depend on the amount and relevance of the case data.
- Service Assistant summarizes the information in your knowledge articles, including ordered procedures. Procedural information can be summarized and combined in a single step.

**Permissions & Article Setup**

- Setup and testing guidance is provided in [Set Up Knowledge Grounding (Optional)](https://help.salesforce.com/s/articleView?id=service.sp_ka_setup.htm&release=264.0.0&type=5 "Ground service plans in your knowledge base with Agentforce Data Libraries."). Additional testing and troubleshooting guidance is provided in [Troubleshoot Knowledge](https://help.salesforce.com/s/articleView?id=service.sp_test_knowledge.htm&language=en_US&type=5).
- Verify the Service Assistant Admin, service reps, and ServicePlanner User (agent user) have all standard and custom permission sets required for knowledge grounding.
- Confirm that you (the admin) have access to the default data space for the Data Cloud Architect permission set. See [Default Data Space Access](https://help.salesforce.com/s/articleView?id=data.c360_a_data_spaces_associate_perm_sets.htm&language=en_US&type=5).
- Grant the ServicePlanner User access to the data categories used in your knowledge base and to any custom knowledge record types.
- Confirm that your articles are public and published. Knowledge articles that are publicly available have IsVisibleInPkb as True.
- Review or add information to the Summary field of your knowledge articles to briefly describe the article and its scope. Having a summary improves search results.

**Data Library Considerations**

- Service Assistant supports all Agentforce Data Library types. These practices cover the Knowledge data type.
- To show citations, enable **Show Sources** in your data library. See [Set Up Knowledge Grounding](https://help.salesforce.com/s/articleView?id=service.sp_ka_setup.htm&language=en_US&type=5). Whether the Sources section shows in a service plan depends on whether Show Sources is enabled when the service plan is generated, not when you view it. If Show Sources isn't enabled during plan generation, the Sources section doesn't appear, even if you enable Show Sources later. If you have service plans that existed before Show Sources is enabled, the Sources sections don't show.
- Only English knowledge articles are referenced in a data library.
- Only published knowledge articles are referenced in a data library. Published articles can be either internal or public.
- Service Assistant can reference only one data library at a time.
- If you set data category filter conditions for your library, make sure that your articles are assigned to the categories you've selected and that the ServicePlanner User has access to the data categories.
- Review your articles to ensure the structure and format match the identifying and content fields you've set in your data library. Identifying fields are used to search your knowledge base to find relevant articles that match the case details. Content fields are used to extract key information from the knowledge articles to create plan steps.
- Don't set Detail, Answer, or Rich Text Area fields as identifying fields. Set fields that hold large amounts of text as content fields. For identifying fields, use fields that are short and under 255 characters, like Title, Summary, or Question. Text Area fields work as identifying fields, but ADL build times are slower.
- Apply any custom knowledge fields to your data library configuration, and grant the ServicePlanner User access to the custom record types.

**Knowledge Indexing**

- Agentforce Data Libraries index and break down your knowledge base into chunks of information. Service Assistant then gathers the 10 most relevant chunks of information and scores each. The chunks with the highest similarity to the case are included as steps in a service plan.
- Service Assistant summarizes the information in your knowledge articles, including ordered procedures. Procedural information can be summarized and combined in a single step.
- Not all steps and information found in the articles are always included in the service plan. The detail and amount of information included in the plan depend on the amount and relevance of the case data.

**Citations and Plan Behavior**

- Steps created from knowledge articles are indicated with a citation like \[1\]. All other steps that aren't cited are created from the subagent instructions. Where the citations are listed depends on the plan type. To provide citations in service plans, enable Show Sources in your data library.
    - For guidance plans, all citations are listed in a single Sources section at the bottom of the component (left image).
    - For dynamic plans, each step has its own Sources section, so the same article can appear under a different citation number from one step to the next (right image).
        
        ![Service plan example with citation callouts](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_intelligence-264-0-0-production-enus/df6f539c-b2f1-454f-96c8-c132a9005e49/support_intelligence/images/service_planner/sp_topic_ka_highlight\(3\).png)
- For guidance plans, if a knowledge article cited in a service plan is deleted after the plan is drafted, the citation number is removed from the plan step and the article is removed from the Sources section. The knowledge content already included in the steps stays in the plan. However, if the plan is redrafted, the knowledge content is omitted from the plan.
- For dynamic plans, this behavior doesn't apply, because service reps can't restart a dynamic plan. The content from the deleted article stays cited in the existing plan steps, but new steps aren't created from the deleted article.
- If a knowledge article cited in a service plan is archived after the plan is drafted, the citation remains in the plan step and the article stays listed in the Sources section. This behavior applies to both guidance and dynamic plans.
    - For guidance plans, if a service rep redrafts the plan, the citation is removed from the step and the Sources list, and the steps originally created from the archived article are also removed.
    - For dynamic plans, the existing steps and citations stay in the plan, and no new steps are created from the archived article.
- When there isn't enough information in your knowledge articles or relevant ones aren't found, Service Assistant uses your subagents and their instructions to create a service plan. If the instructions don't contain enough information, Service Assistant can propose its own steps that aren't based on any grounding sources. In guidance plans, such steps are indicated with an \*. In dynamic plans, Service Assistant uses language similar to "I couldn't find any information in company documents. Here is what I suggest."
    
    ![Service plan example with basic instructions and non-grounded steps](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_intelligence-264-0-0-production-enus/df6f539c-b2f1-454f-96c8-c132a9005e49/support_intelligence/images/service_planner/sp_plan_basic.png)

**Maintenance**

- Libraries are updated if there are changes to knowledge articles, such as the editing, deletion, or addition of articles. The build automatically refreshes when new articles or changes to existing articles have been published in the last 24 hours.
- You can refresh your library at any time by rebuilding the search index for the library in the Search Index tab of the Data Cloud app. The name of your search index is the same as your data library. See [Rebuild a Search Index Configuration](https://help.salesforce.com/s/articleView?id=data.c360_a_search_index_rebuild_search_index.htm&type=5&language=en_US).