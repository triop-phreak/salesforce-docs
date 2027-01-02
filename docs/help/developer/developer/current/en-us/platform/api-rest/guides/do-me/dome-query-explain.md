---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6d3d7f3d607ea64f07de7e4a8327ce0d2ae67d7bda0e59337021525fa5c23bbb
title: Get Feedback on Query Performance (Beta)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/api-rest/guides/do-me/dome-query-explain.md
canonical_url: https://developer.salesforce.com/docs/platform/api-rest/guide/dome-query-explain.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c3a689b3a2f52dfbb64534fed5fc9a45a641fc7f7fc57d9a561326d0aac876bf
products:
  - Salesforce Platform
---

# Get Feedback on Query Performance (Beta)

To get feedback on how Salesforce executes your query, report, or list view, use the Query resource along with the `explain` parameter. Salesforce analyzes each query to find the optimal approach to obtain the query results. Depending on the query and query filters, Salesforce uses an index or internal optimization. To return details on how Salesforce optimizes your query, without actually running the query, use the `explain` parameter. Based on the response, decide whether to fine-tune the performance of your query, like adding filters to make the query more selective.

**note:** This feature is a Beta Service. Customer may opt to try such Beta Service in its sole discretion. Any use of the Beta Service is subject to the applicable Beta Services Terms provided at [Agreements and Terms](https://www.salesforce.com/company/legal/agreements/).

The response contains one or more query execution plans, sorted from most optimal to least optimal. The most optimal plan is the plan that’s used when the query, report, or list view is executed.

For more details on the fields returned when using `explain`, see the `explain` parameter in [Query Options Headers](https://developer.salesforce.com/docs/atlas.en-us.api_rest.meta/api_rest/headers_queryoptions.htm). For more information on making queries more selective, see [Working with Very Large SOQL Queries](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/langCon_apex_SOQL_VLSQ.htm) in the *Apex Developer Guide*.

## Example: Feedback on Query Performance

The following performance feedback query uses Merchandise__c:

```nolang
curl https://MyDomainName.my.salesforce.com/services/data/v68.0/query/?explain=
SELECT+Name+FROM+Merchandise__c+WHERE+CreatedDate+=+TODAY+AND+Price__c+>+10.0
```

The response body for a performance feedback query looks like this:

```nolang
{
  "plans" : [ {
    "cardinality" : 1,
    "fields" : [ "CreatedDate" ],
    "leadingOperationType" : "Index",
    "notes" :  [ {
      "description" : "Not considering filter for optimization because unindexed",
      "fields" : [ "IsDeleted" ],
      "tableEnumOrId" : "Merchandise__c"
    } ],
    "relativeCost" : 0.0,
    "sobjectCardinality" : 3,
    "sobjectType" : "Merchandise__c"
  }, {
    "cardinality" : 1,
    "fields" : [ ],
    "leadingOperationType" : "TableScan",
    "notes" :  [ {
      "description" : "Not considering filter for optimization because unindexed",
      "fields" : [ "IsDeleted" ],
      "tableEnumOrId" : "Merchandise__c"
    } ],
    "relativeCost" : 0.65,
    "sobjectCardinality" : 3,
    "sobjectType" : "Merchandise__c"
  } ]
}

```

This response indicates that Salesforce found two possible execution plans for this query. The first plan uses the CreatedDate index field to improve the performance of this query. The second plan scans all records without using an index. If the query is executed, the first plan is used. Both plans note that there’s no secondary optimization for filtering out records marked as deleted because the IsDeleted field isn’t indexed.

