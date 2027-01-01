---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f64045ec411b5c5451739e7d0d2a8cf06b4ef2dce194d69dbb3164e887da975b
title: Hybrid Search Query Expressions for Autodrop
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_hybridsearch_autodrop_query.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_hybridsearch_autodrop_query.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 66fb10f309763f4ae3ac0bb81d6c2d3a6f1d713b0e8bbec1a6efb51357e9948f
description: Use Data 360 Query API to configure autodrop for hybrid search results.
products:
  - Data 360
release: "264"
---
# Hybrid Search Query Expressions for Autodrop

Use Data 360 Query API to configure autodrop for hybrid search results.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>All Editions</strong> supported by Data 360. See <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_dc_editions.htm&amp;language=en_US" target="_blank">Data 360 edition availability</a>.</td></tr></tbody></table>

You can configure autodrop for keyword search results, vector search results, or hybrid search results. For best results either use autodrop for keyword search and vector search, or just hybrid search results. Do not use autodrop for all search types together in a query.

The num\_drops integer parameter passed to “autodrop\_keyword”, “autodrop\_vector”, and “autodrop\_hybrid” defines the number of significant score drops that hybrid search function must detect in the corresponding score list to truncate results.

Use this syntax for autodrop with keyword search and vector search results.

```sql
select * from hybrid_search(
    table(<Search_index_DMO>), 
    ‘<Search String>’,
    '<PreFilteringColumn><Operator><Value>', 
    '<Limit Results>', 
    ‘{ "autodrop_keyword": {"num_drops": 2},  "autodrop_vector":{"num_drops": 5 }}’
);

)
```

Where:

"autodrop\_keyword": {"num\_drops": 2}

Drops retrieved keyword search results at the second significant score cutoff point.

"autodrop\_vector":{"num\_drops": 5 }

Drops retrieved vector search results at the fifth significant cutoff point.

Use this syntax for autodrop with hybrid search results.

```sql
select * from hybrid_search(
    table(<Search_index_DMO>), 
    ‘<Search String>’,
    '<PreFilteringColumn><Operator><Value>', 
    '<Limit Results>', 
    ‘{{ "autodrop_hybrid": {"num_drops": 1}}’
);

      
```

Where:

{ "autodrop\_hybrid": {"num\_drops": 1}

Drops the combined hybrid search results at the first significant score cutoff point.

If you don’t apply a quality filter in a vector search query, the search always returns the number of results (topK results) requested. Keyword search returns results that only match terms of the query contained in the documents.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/images/icon_example.png)

Example

For example, consider this scenario for keyword search result scores that includes two score drops.

1. Result A: Score 0.95
2. Result B: Score 0.92
3. Result C: Score 0.88
4. Result D: Score 0.40 - **Sharp drop in score**
5. Result E: Score 0.38
6. Result F: Score 0.35
7. Result G: Score 0.10 - **Sharp drop in score**
8. Result H: Score 0.80
9. Result I: Score 0.05

If you configure “autodrop\_keyword” with num-drops = 1, hybrid search detects the first significant drop after Result C (between 0.88 and 0.40). Hybrid search removes Results D, E, F, G, H, and I from the final search results. The search query returns results, Result A, Result B, and Result C.

If you configure “autodrop\_keyword” with num\_drops = 2, hybrid search detects the first drop after Result C (between 0.88 and 0.40) and a second drop after Result F (between 0.35 and 0.10). The search query removes Results G, H, and I and returns results A through F.

#### See Also

- [_Salesforce Help_: Hybrid Search Best Practices](https://help.salesforce.com/s/articleView?id=data.c360_a_hybridsearch_autodrop_best_practices.htm&release=264.0.0&type=5 "Use these best practices to configure autodrop for Data 360hybrid search results.")