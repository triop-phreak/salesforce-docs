---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5fe9425dcf475aafbd48bf02283067473bf5b4c1f450812113f18a6432b49322
title: Changed Connect REST API Request Bodies in Salesforce Contracts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/260-0-0/rn_contracts_changed_connect_api_resources.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_contracts_changed_connect_api_resources.htm&release=260&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d6fcb11d5ec79b322aa92b12d8f3750909838e60ba827b270f61052ba24dbdce
description: The Content Link Load and Data Sync APIs include enhancements to reduce multiple per-field queries into a single grouped fetch request for improved performance.
products:
  - Cross Cloud Packages Solutions
release: "260"
---
# Changed Connect REST API Request Bodies in Salesforce Contracts

The Content Link Load and Data Sync APIs include enhancements to reduce multiple per-field queries into a single grouped fetch request for improved performance.

Content Link Input and Content Link Data Sync Input

These request bodies have this new property.

`isBulkRequest`—Specify whether the API must group and fetch fields associated with the same object ID together in a single bulk request.

#### See Also

- [_Revenue Cloud Developer Guide_: Data True-Up Resources](https://developer.salesforce.com/docs/atlas.en-us.clm_developer_guide.meta/clm_developer_guide/connect_resources_data_true_up_resources.htm)