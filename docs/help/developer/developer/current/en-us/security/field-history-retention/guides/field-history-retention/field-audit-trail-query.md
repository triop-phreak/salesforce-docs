---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f0b6a2aeb176442b87cb3b50bc899a9e41c727f45833c1ca28fb70feddc9f4a6
title: Query Batches of Archived Field History Data
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/security/field-history-retention/guides/field-history-retention/field-audit-trail-query.md
canonical_url: https://developer.salesforce.com/docs/platform/field-history-retention/guide/field-audit-trail-query.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: eb95b7a9db1f5840979aadb8f574216b48f7ee347bfec1dd22f2d7843d6074eb
products:
  - Security
---

# Query Batches of Archived Field History Data

You can query Field Audit Trail entries stored on the `FieldHistoryArchive` object.

|Required Editions|
|-----------------|
|Available in: Lightning Experience|
|Available in: **Enterprise**, **Performance**, and **Unlimited** Editions with the purchase of Salesforce Shield or Field Audit Trail licenses.|

**note:** This content relates to Field Audit Trail. Read about implementing field audit trail using Shield Extension in [Own from Salesforce](https://help.salesforce.com/s/articleView?id=platform.own_from_salesforce.htm&type=5).

To return a large number of results, use a URI query.

```nolang
/services/data/vXX.X/jobs/query
```

Here’s an example Post request.

```nolang
{
    "operation": "query",
    "query": "SELECT ParentId, FieldHistoryType, Field, Id, NewValue, OldValueFROM FieldHistoryArchive WHERE FieldHistoryType = ‘Account’ AND CreatedDate > LAST_MONTH"
}
```

For more information about Bulk API queries, read [Get Results for a Query Job](https://developer.salesforce.com/docs/atlas.en-us.api_asynch.meta/api_asynch/query_get_job_results.htm) in the Bulk API 2.0 and Bulk API Developer Guide.

You can also make a CURL request.

```nolang
curl --include --request GET \
--header "Authorization: Bearer token" \
--header "Accept: text/csv" \
https://instance.salesforce.com/services/data/vXX.X/jobs/query/750R0000000zxr8IAA/results ?maxRecords=50000
```

These examples result in a CSV file that you can examine for auditing purposes.

