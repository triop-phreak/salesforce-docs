---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a06b466520c8c89abe8243bc62db98a3875db5fcda90dc35e9e88e5a29dd8169
title: "Interface: RecordQueryResult"
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/salesforce-functions/functions/guide/nodesdk/interfaces/recordqueryresult.md
canonical_url: https://developer.salesforce.com/docs/platform/functions/guide/recordqueryresult.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: fed2caec17e3b549aa21e798bff89b6644a94bdb68e7dc682fb175e6c29559d1
products:
  - Salesforce Platform
---
[sf-fx-runtime-nodejs](https://developer.salesforce.com/docs/platform/functions/NODE_README.md) / RecordQueryResult

# Interface: RecordQueryResult

Represents the result of a record query.

## Properties

### done

If true, no additional records can be retrieved from the query result.
If false, one or more records remain to be retrieved.

• `Readonly` **done**: _boolean_


---

### nextRecordsUrl

The URL for the next set of records, if any.

• `Optional` `Readonly` **nextRecordsUrl**: _string_


---

### records

The records in this query result.

• `Readonly` **records**: [_Record_](https://developer.salesforce.com/docs/platform/functions/modules.md#record)[]


---

### totalSize

The total amount of records returned by the query.

• `Readonly` **totalSize**: _number_

