---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f6b4b95c89e089751d297eb3d93ef942b633b65e994d3aee2a50593608cb9995
title: SOQL with FieldHistoryArchive
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/security/field-history-retention/guides/field-history-retention/field-history-soql.md
canonical_url: https://developer.salesforce.com/docs/platform/field-history-retention/guide/field-history-soql.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 74562405ae8b5a9ad73a3e324e91f33805041b3fb89d7bb545c8c2f2e9ccba29
products:
  - Security
---

# SOQL with FieldHistoryArchive

You can use a subset of SOQL commands to query `FieldHistoryArchive`.

The allowed subset of SOQL commands lets you retrieve archived data for finer-grained processing. You can use the `WHERE` clause to filter the query by specifying comparison expressions for the `FieldHistoryType`, `ParentId`, and `CreatedDate` fields. You must specify the `FieldHistoryType` first, followed by either `ParentId` or `CreatedDate`. You can use `=`, `<`, `>`, `<=`, or `>=`, or `IN`. on the last field in your query. Any prior fields in your query can only use the `=` operator. The `!=`, `LIKE`, `NOT IN`, `EXCLUDES`, and `INCLUDES` operators are not valid in any query.

You can use the `LIMIT` clause to limit the number of returned results. If you don’t use the `LIMIT` clause, a maximum of 2,000 results are returned. You can retrieve more batches of results by using `queryMore()`.

```soql
SELECT FIELD_LIST 
FROM FieldHistoryArchive
[WHERE FIELD_HISTORY_TYPE_EXPRESSION [AND PARENT_ID_EXPRESSION[AND CREATED_DATE_EXPRESSION]] ]
[LIMIT ROWS]
```

Where `FIELD_LIST`, `FIELD_HISTORY_TYPE_EXPRESSION`, `PARENT_ID_EXPRESSION`, `CREATED_DATE_EXPRESSION`, and `ROWS` are variables.

## Examples: Allowed Queries

- Unfiltered

    - : 
      ```soql
      SELECT ParentId, FieldHistoryType, Field, Id, NewValue, OldValue 
      FROM FieldHistoryArchive
      ```

- Filtered on FieldHistoryType

    - : 
      ```soql
      SELECT ParentId, FieldHistoryType, Field, Id, NewValue, OldValue 
      FROM FieldHistoryArchive 
      WHERE FieldHistoryType = ‘Account’
      ```

- Filtered on FieldHistoryType and ParentId

    - : 
      ```soql
      SELECT ParentId, FieldHistoryType, Field, Id, NewValue, OldValue 
      FROM FieldHistoryArchive 
      WHERE FieldHistoryType = ‘Account’ AND ParentId=’906F00000008unAIAQ’ 
      ```

- Filtered on FieldHistoryType, ParentId, and CreatedDate

    - : 
      ```soql
      SELECT ParentId, FieldHistoryType, Field, Id, NewValue, OldValue 
      FROM FieldHistoryArchive 
      WHERE FieldHistoryType = ‘Account” AND ParentId=’906F00000008unAIAQ’ AND CreatedDate > LAST_MONTH
      ```

- Filtered on FieldHistoryType and CreatedDate

    - : 
      ```soql
      SELECT ParentId, FieldHistoryType, Field, Id, NewValue, OldValue 
      FROM FieldHistoryArchive 
      WHERE FieldHistoryType = ‘Account” AND CreatedDate >= LAST_MONTH
      ```

The following table describes the SOQL functions that are available for querying archived fields.

**note:** All number fields that are returned from a SOQL query of archived objects are in standard notation, not scientific notation as in the number fields in the entity history of standard objects.

|Functionality|Details|
|-------------|-------|
|DATE LITERALS|_yesterday_, _last_week_, and so on|
|LIMIT| |
|WHERE|Filtering only on `FieldHistoryType`, `ParentId`, and `CreatedDate`|

