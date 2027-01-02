---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5281dee26f36ab4f2dc271404904e23e1b3c1e98b062964c09e7a0f325acfe08
title: QueryOptions
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/api-soap/guides/api/header/sforce-api-header-queryoptions.md
canonical_url: https://developer.salesforce.com/docs/platform/api/guide/sforce-api-header-queryoptions.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: fc96271bad92f00854dedacdd86dfa9aa57a3c1a7d811091ffef214de3cec19f
products:
  - Salesforce Platform
---

# QueryOptions

Specifies the preferred batch size for queries. The system sometimes creates batches that are larger or smaller than the specified size to maximize performance.

## Associated API Calls

[`query()`](https://developer.salesforce.com/docs/platform/api/calls/sforce-api-calls-query.md), [`queryMore()`](https://developer.salesforce.com/docs/platform/api/calls/sforce-api-calls-querymore.md), [`retrieve()`](https://developer.salesforce.com/docs/platform/api/calls/sforce-api-calls-retrieve.md)

## Fields

### `batchSize`

**Type:** int

**Description:** The batch size for the number of records returned in a `query()` or `queryMore()` call. Child objects count toward the number of records for the batch size. For example, in relationship queries, multiple child objects are returned per parent row returned. The default and the maximum are 2,000; the minimum is 200. There is no guarantee that the requested batch size is the actual batch size. To maximize performance, the number of results returned can vary based on the size and complexity of the records..

## Sample Code

For code examples, see Change the Batch Size in Queries in the [Salesforce SOQL and SOSL Reference Guide](https://developer.salesforce.com/docs/atlas.en-us.soql_sosl.meta/soql_sosl/).
