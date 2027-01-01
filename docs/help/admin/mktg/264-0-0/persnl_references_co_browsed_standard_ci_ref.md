---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 12f3a49765b9aa804d06dbc8a0131afcaa2306449fc012fd9a1cb3666255d4f4
title: Co-Browsed Standard Insight for Articles
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/persnl_references_co_browsed_standard_ci_ref.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.persnl_references_co_browsed_standard_ci_ref.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b97f255374d457ff51bc419997bc302573c6660e7d584d6acc55aff93aa267e8
description: This insight determines the articles most co-browsed in reference to the current article.
products:
  - Marketing
  - Salesforce Personalization
  - Marketing Cloud Next
release: "264"
---
# Co-Browsed Standard Insight for Articles

This insight determines the articles most co-browsed in reference to the current article.

When creating this insight, use the instructions in [Create a Calculated Insight Using SQL](https://help.salesforce.com/s/articleView?id=data.c360_a_get_started_with_calculated_insights.htm&language=en_US) in Data 360 documentation. You can then add the insight to the Salesforce Personalization near real-time item data graph.

```
SELECT 
     ssot__KnowledgeArticleVersion__dlm.ssot__Id__c as article1__c,
     Table2.knowledgeArticle_id as article2__c,
     SUM(Table2.count__c) as count_Article2__c
FROM
(
     SELECT 
          ssot__KnowledgeArticleEngagement__dlm.ssot__IndividualId__c individual_id,
          ssot__KnowledgeArticleEngagement__dlm.ssot__KnowledgeArticleVersionId__c  
          knowledgeArticle_id,
          count (ssot__KnowledgeArticleEngagement__dlm.ssot__Id__c) count__c
     FROM 
          ssot__KnowledgeArticleEngagement__dlm
     WHERE 
          ssot__KnowledgeArticleEngagement__dlm.ssot__EngagementChannelAction__c IN ( 
          'catalog-object-click-start' )
     GROUP BY 
          ssot__KnowledgeArticleEngagement__dlm.ssot__IndividualId__c,
          ssot__KnowledgeArticleEngagement__dlm.ssot__KnowledgeArticleVersionId__c
) as Table1
     JOIN
     (
          SELECT 
               ssot__KnowledgeArticleEngagement__dlm.ssot__IndividualId__c individual_id,
               ssot__KnowledgeArticleEngagement__dlm.ssot__KnowledgeArticleVersionId__c   
               knowledgeArticle_id,
               count (ssot__KnowledgeArticleEngagement__dlm.ssot__Id__c) count__c
          FROM 
               ssot__KnowledgeArticleEngagement__dlm
          WHERE    
               ssot__KnowledgeArticleEngagement__dlm.ssot__EngagementChannelAction__c IN ( 
               'catalog-object-click-start' )
          GROUP BY 
               ssot__KnowledgeArticleEngagement__dlm.ssot__IndividualId__c,
               ssot__KnowledgeArticleEngagement__dlm.ssot__KnowledgeArticleVersionId__c
     ) as Table2
          ON 
               Table1.individual_id = Table2.individual_id
     JOIN 
          ssot__KnowledgeArticleVersion__dlm
          ON 
               ssot__KnowledgeArticleVersion__dlm.ssot__Id__c = Table1.knowledgeArticle_id
WHERE 
     Table1.knowledgeArticle_id <> Table2.knowledgeArticle_id
GROUP BY 
     ssot__KnowledgeArticleVersion__dlm.ssot__Id__c,
     Table2.knowledgeArticle_id
```