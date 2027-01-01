---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: eb25f332758a71412c5b8ed4338f76e73f9ae54d52801e22426cca90ef361185
title: Hybrid Search Autodrop Best Practices
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_hybridsearch_autodrop_best_practices.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_hybridsearch_autodrop_best_practices.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b09ef0eca38a28ff9918522d998e166237cf8d46ea3a8818d5e6d3f52a58fadc
description: Use these best practices to configure autodrop for Data 360hybrid search results.
products:
  - Data 360
release: "264"
---
# Hybrid Search Autodrop Best Practices

Use these best practices to configure autodrop for Data 360hybrid search results.

- Use these recommended values for autodrop, for keyword search results use 2 and for vector search results use 5. Test these configurations and adjust them as needed for your use case and queries.
    - For keyword search results we recommend autodrop value of 2 and for vector search results we recommend a autodrop value of 5.
        
        ```
        { "autodrop_keyword": {"num_drops": 2},  "autodrop_vector":{"num_drops": 5 }}
        ```
    - The default autodrop value is less aggressive for keyword search results.
        
        ```
        { "autodrop_keyword": {"num_drops": 5},  "autodrop_vector":{"num_drops": 5 }}
        ```
- Due to the nature of hybrid search results distribution autodrop can lead to unexpected behavior. We recommend that you use the “autodrop\_vector” and “autodrop\_keyword” parameters instead of the “autodrop\_hybrid” parameter.
    
    ```
    select * from hybrid_search(
        table(<Search_index_DMO>), 
        ‘<Search String>’,
        '<PreFilteringColumn><Operator><Value>', 
        '<Limit Results>', 
        ‘{ "autodrop_keyword": {"num_drops": 2},  "autodrop_vector":{"num_drops": 5 }}’
    );
    ```
- To ensure your search results include the most relevant results, calibrate the number of autodrops with a set of test queries and gradually vary the value until the relevant results are present in the result set.
    
    To make hybrid search autodrop less aggressive and retain more results, consider increasing the num\_drops value. An overly aggressive autodrop can cut off important documents, especially if score drops aren't pronounced in your data set or if you have a broader definition of relevant results. You can adjust “autodrop\_keyword”, “autodrop\_vector”, or “autodrop\_hybrid” based on where you notice a loss of relevant results.
    
    To make hybrid search autodrop more aggressive and retain the most highly relevant results, decrease the value of num\_drops. For instance, if your search results still include a significant number of irrelevant documents even after the initial autodrop, and the default num\_drops doesn’t’ effectively filter out the noise, you should decrease the num\_drops value.
- If the value of autodrop exceeds the actual number of score drops in the list, no truncation is applied.
- If documents contain many similar terms, applying autodrop on keyword results helps to keep only the most relevant results.
- Alternatively, you can simply reduce your result set by setting a limit on the number of results returned for a query. For more details see, [Run Hybrid Search Queries with Query API](https://help.salesforce.com/s/articleView?id=data.c360_a_hybridsearch_index_query.htm&type=5&language=en_US). In this example, the limit is set to two results for the query.
    
    ```
    select * from hybrid_search(
           table(Knowledge_full_index__dlm),
           'How to input special mark/character when using keyboard input data field','', 2)
    ```

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/images/icon_example.png)

Example This example shows a hybrid search query without autodrop configuration.

```sql
select Chunk__c, hybrid_score__c, keyword_score__c, vector_score__c, chk.SourceRecordId__c
        from hybrid_search(table(Indeed_English_index__dlm), 'Maximize', '', 100, '{ "dfr" : {} }') hsearch 
        join Indeed_English_chunk__dlm chk on hsearch.RecordId__c = chk.RecordId__c
        ORDER BY hybrid_score__c DES
```

With autodrop configured for vector search results and keyword search results, the search results are scoped down to the most relevant results.

```
select Chunk__c, hybrid_score__c, keyword_score__c, vector_score__c, chk.SourceRecordId__c
        from hybrid_search(table(Indeed_English_index__dlm), 'Maximize', '', 100, '{ "autodrop_keyword": {"num_drops": 2},  "autodrop_vector":{"num_drops": 5 }}') hsearch 
        join Indeed_English_chunk__dlm chk on hsearch.RecordId__c = chk.RecordId__c
        ORDER BY hybrid_score__c DESC
```