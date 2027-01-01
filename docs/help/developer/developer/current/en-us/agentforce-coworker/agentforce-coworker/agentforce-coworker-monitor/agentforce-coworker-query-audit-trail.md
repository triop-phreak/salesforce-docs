---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1c77860debb06219bc13cd57f1afd41dd47666da351025db6b9b119b6b52d406
title: Review Agentforce Coworker Responses in Data 360
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/agentforce-coworker/agentforce-coworker/agentforce-coworker-monitor/agentforce-coworker-query-audit-trail.md
canonical_url: https://developer.salesforce.com/docs/data/agentforce-coworker/guide/agentforce-coworker-query-audit-trail.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 64741a3965710f48bfe80692ee0327c02d80dff407cf9fa067f0363a28107041
products:
  - Agentforce
---
# Review Agentforce Coworker Responses in Data 360

Query the Einstein Audit and Feedback data model objects (DMOs) in Data 360 to see how the large language model (LLM) responds.

| **REQUIRED EDITIONS AND PERMISSIONS**                      |                                                                                                                                                              |
| ---------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Available in:                                              | Enterprise, Unlimited, and Agentforce 1 Editions                                                                                                             |
| To query Agentforce Coworker audit trail data in Data 360: | See permissions table in [Create and Run Queries in Query Editor](https://help.salesforce.com/s/articleView?id=data.c360_a_query_editor_create_queries.htm). |

## Before You Begin

- Turn on Einstein Audit and Feedback data collection. See [Einstein Audit and Feedback Data](https://help.salesforce.com/s/articleView?id=ai.generative_ai_feedback.htm&type=5).

## Query the Agentforce Coworker Audit Trail in Query Editor

Each audit trail query joins three DMOs: GenAIGeneration to GenAIGatewayResponse on `generationResponseId__c`, and GenAIGatewayResponse to GenAIGatewayRequest on `generationRequestId__c = gatewayRequestId__c`. To filter for Agentforce Coworker, use `req.feature__c = 'Agentforce Coworker'`.

1. In Data 360, open **Query Editor**.
2. Enter the example query in this topic.
3. Run the query.

## Example Query for Agentforce Coworker Audit Trails

### Extract the Agentforce Coworker Response Text

The `llm_response` column contains raw JSON, with tool invocations mixed in with the response text. This query extracts only the text content.

```sql
-- Extracting just the LLM response TEXT
SELECT
   req.timestamp__c                                             AS event_time,
   req.UserId__c                                                AS user_id,
   SUBSTRING(
       gen.responseText__c,
       POSITION('"content":"' IN gen.responseText__c) + LENGTH('"content":"'),
       POSITION('"' IN SUBSTRING(
           gen.responseText__c,
           POSITION('"content":"' IN gen.responseText__c) + LENGTH('"content":"')
         )) - 1
   )                                                            AS llm_response_text
FROM        GenAIGeneration__dlm gen
JOIN        GenAIGatewayResponse__dlm res
   ON      gen.generationResponseId__c  = res.generationResponseId__c
JOIN        GenAIGatewayRequest__dlm req
   ON      res.generationRequestId__c   = req.gatewayRequestId__c
WHERE req.feature__c = 'Agentforce Coworker'
 AND POSITION('"content":"' IN gen.responseText__c) > 0
 AND SUBSTRING(
   gen.responseText__c,
   POSITION('"content":"' IN gen.responseText__c) + LENGTH('"content":"'),
   1
   ) != '"'
ORDER BY req.timestamp__c DESC
LIMIT 100
```
