---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4aa5aaa7878e15a209b801829bf3d42f70d13b39c7503b2e6ab0d1ee9b5cf35b
title: Gain Insights from Knowledge/RAG Quality Data and Metrics
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/generative_ai_monitor_retrieval_use.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.generative_ai_monitor_retrieval_use.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ff570ef3a899619f41e55f7e84fcf408715ed172ab510f2df027ad658b9ced14
description: To analyze Knowledge/RAG Quality Data and Metrics data, you can use pre-built dashboards and reports, or you can build your own. You can also run queries on the DMOs.
products:
  - Agentforce
  - Cross Cloud
release: "264"
---
# Gain Insights from Knowledge/RAG Quality Data and Metrics

To analyze Knowledge/RAG Quality Data and Metrics data, you can use pre-built dashboards and reports, or you can build your own. You can also run queries on the DMOs.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions. <a href="https://help.salesforce.com/s/articleView?id=ai.agent_setup_explore_types.htm&amp;release=264.0.0&amp;type=5" title="Learn about agent types and default templates for specific clouds and common use cases.">Required add-on licenses vary by agent type.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d19226e76">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d19226e76 ">To view and access reports and dashboards</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d19226e76 ">Data Cloud User</td>

          </tr>
        </tbody>
      </table>

To access pre-built reports and dashboards, make sure that you have Data Cloud User permissions. See [Create Data Cloud Users and Assign Permissions](https://help.salesforce.com/s/articleView?id=data.c360_a_setup_walkthrough.htm&type=5&language=en_US).

## Use Agent Analytics

Monitor quality scores in Agent Analytics.

View data for Average Answer Faithfulness Score, Average Answer Relevance Score, and Average Context Relevance Score. To learn more, see [Analyze Agent KPIs, Sessions, and Intents](https://help.salesforce.com/s/articleView?id=ai.generative_ai_agent_analytics.htm&release=264.0.0&type=5 "Analyze KPIs and sessions with Agent Analytics and Sessions & Intents.").

## Use the Built-in Dashboard

Monitor quality scores in the built-in dashboard for Knowledge/RAG Quality Data and Metrics.

1. Click **App Launcher**, and in the search field, enter Data Cloud.
2. To see the dashboard, from Data Cloud, click **Dashboards**.
3. Click **All Folders** under FOLDERS.
4. In the Folders column, click a link to the Knowledge/RAG Quality folder.
5. Select the **Knowledge/RAG Quality Data and Metrics** dashboard.
    
    **Dashboard for Knowledge/RAG Quality Data and Metrics**
    
    ![Dashboard showing a visualization of example run-time data from Knowledge/RAG Quality Data and Metrics.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-generative_ai-264-0-0-production-enus/55f3e6ac-eaa9-4fc4-b3f4-a581851a1aa7/generative_ai/images/generative_ai_monitor_retrieval_use_dashboard.png)

## Use the Built-In Reports

Monitor quality scores by using the built-in reports for Knowledge/RAG Quality Data and Metrics. You can create a report from the dashboard, or you can follow these instructions.

1. Click **App Launcher**, and in the search field, enter Data Cloud.
2. To see reports, from Data Cloud, click **Reports**.
3. Click **All Folders** under FOLDERS.
4. In the Folders column, click a link to the Knowledge/RAG Quality folder.
5. Select a report.
    
    **Report for Knowledge/RAG Quality Data and Metrics**
    
    ![Report showing example run-time data from Knowledge/RAG Quality Data and Metrics.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-generative_ai-264-0-0-production-enus/55f3e6ac-eaa9-4fc4-b3f4-a581851a1aa7/generative_ai/images/generative_ai_monitor_retrieval_use_report.png)

To analyze Knowledge/RAG Quality Data and Metrics, you can also build custom reports in Data 360 that pull relevant information from the DMOs in the [Data Model for Knowledge/RAG Quality Data and Metrics](https://help.salesforce.com/s/articleView?id=ai.generative_ai_monitor_retrieval_data_model.htm&release=264.0.0&type=5 "Use the data in these data model objects (DMOs) and data lake objects (DLOs) to build reports, dashboards, and queries that provide insights into knowledge retrieval events."). To learn more, see [Data 360 Reports and Dashboards](https://help.salesforce.com/s/articleView?id=data.datacloud_reports_dashboards_overview.htm&type=5&language=en_US).

## Query the Data Model

Write ad hoc queries that pull relevant information from the DMO and (in some cases) the DLOs in the [Data Model for Knowledge/RAG Quality Data and Metrics](https://help.salesforce.com/s/articleView?id=ai.generative_ai_monitor_retrieval_data_model.htm&release=264.0.0&type=5 "Use the data in these data model objects (DMOs) and data lake objects (DLOs) to build reports, dashboards, and queries that provide insights into knowledge retrieval events."). To learn more, see [Query Data in Data 360](https://help.salesforce.com/s/articleView?id=data.c360_a_query_data_in_dc.htm&type=5&language=en_US).

Query Tips

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-generative_ai-264-0-0-production-enus/55f3e6ac-eaa9-4fc4-b3f4-a581851a1aa7/images/icon_note.png)

Note

- In the default dataspace, the prefix for Field API Names is `ssot__`, such as `ssot__Id__c`. If your Salesforce org uses a custom dataspace, replace `ssot__` with your dataspace's prefix, such as `std__`.

Here's an example query:

```
SELECT "ssot__AgentGeneratedResponseText__c",
       "ssot__AiGatewayRequestId__c",
       "ssot__AiResponseGenerationId__c",
       "ssot__AiRetrieverRequestId__c",
       "ssot__AnswerRelevancyScoreNumber__c",
       "ssot__ContextPrecisionScoreNumber__c",
       "ssot__CreatedById__c",
       "ssot__CreatedDate__c",
       "ssot__DataSourceObject__c",
       "ssot__DataSource__c",
       "ssot__ExternalRecordId__c",
       "ssot__ExternalSourceId__c",
       "ssot__FaithfulnessRelevancyScoreNumber__c",
       "ssot__InternalOrganization__c",
       "ssot__KQ_id__c",
       "ssot__LastModifiedById__c",
       "ssot__LastModifiedDate__c",
       "ssot__LastProcessedReqTimestamp__c",
       "ssot__RetrievedContextIdListText__c",
       "ssot__RetrieverApiName__c",
       "ssot__RetrieverTraceId__c",
       "ssot__RetrieverTraceSpanId__c",
       "ssot__SourceDocumentIdListText__c",
       "ssot__SystemModstamp__c",
       "ssot__UserUtteranceText__c",
       "ssot__cdp_sys_PartitionDate__c",
       "ssot__cdp_sys_SourceVersion__c",
       "ssot__id__c",
       "ssot__metricCreatedTimestamp__c",
       "ssot__orgId__c"
       FROM "AiRetrieverQualityMetric__dll"
       LIMIT 10
```

## Join Knowledge/RAG Quality Data with Agentforce Session Tracing Data

These examples show how to join Knowledge/RAG Quality data with data in the Session Tracing Data Model (STDM).

Example with Query Editor

```
SELECT * FROM "ssot__AiAgentInteraction__dlm" 
     INNER JOIN "ssot__AiRetrieverQualityMetric__dlm" ON "ssot__AiAgentInteraction__dlm"."ssot__attributetext__c" LIKE CONCAT('%',"ssot__AiRetrieverQualityMetric__dlm"."ssot__RetrieverTraceId__c",'%') AND "ssot__AiAgentInteractionType__c"='TURN'
     INNER JOIN "ssot__AiAgentInteractionMessage__dlm" ON "ssot__AiAgentInteractionMessage__dlm"."ssot__AiAgentInteractionId__c" = "ssot__AiAgentInteraction__dlm"."ssot__Id__c" AND "ssot__AiAgentInteractionMessageType__c"='Input'
     INNER JOIN "ssot__AiAgentSessionParticipant__dlm" ON "ssot__AiAgentSessionParticipant__dlm"."ssot__Id__c" = "ssot__AiAgentInteractionMessage__dlm"."ssot__AiAgentSessionParticipantId__c" AND "ssot__AiAgentSessionParticipantRole__c"='USER'
     INNER JOIN "ssot__AiAgentInteractionStep__dlm" ON
     "ssot__AiAgentInteractionStep__dlm"."ssot__AiAgentInteractionId__c"="ssot__AiAgentInteraction__dlm"."ssot__Id__c" AND "ssot__AiAgentInteractionStepType__c"='ACTION_STEP'
```

Example Using the Data 360 Semantic Data Model (SDM)

```
SELECT * FROM "ssot__AiAgentInteraction__dlm" 
      JOIN "ssot__AiRetrieverQualityMetric__dlm" ON "ssot__TelemetryTraceId__c"="ssot__RetrieverTraceId__c"
```

## Build Data 360 Reports

To analyze Knowledge/RAG Quality Data and Metrics, build reports in Data 360 that pull relevant information from the `AiRetrieverQualityMetric` DMO. You can use calculated insights to create metrics that can trigger alerts. To learn more, see [Data 360 Reports and Dashboards.](https://help.salesforce.com/s/articleView?id=data.datacloud_reports_dashboards_overview.htm&type=5&language=en_US)