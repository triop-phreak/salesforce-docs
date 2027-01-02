---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 90debb6c1b13ff0b5436202025d275f1e9eee40d3cbd1e1a3498154ca2690c11
title: Decision Matrix
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/omnistudio/omnistudio-api/resources/connect-resources-decision-matrix.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-resources-decision-matrix.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ec7fdf58a97d8129c6b9c789908dba9dbc11204daa55e41ed8b14abd5192efe7
products:
  - Industry Solutions
---

# Decision Matrix

Retrieve the details for a given decision matrix record (also known as calculation matrix).

## Resource



```nolang
/connect/omnistudio/decision-matrices/${matrixId}
```

## Example URI



```nolang
/services/data/v53.0/connect/omnistudio/decision-matrices/0lIx0000000000zEAA
```

## Available Version

53.0

## Requires Chatter

No

## HTTP Methods

GET

## Response Body for GET

[Decision Matrix Result](https://developer.salesforce.com/docs/industries/industries-common-dev/responses/connect-responses-decision-matrix-result.md)
