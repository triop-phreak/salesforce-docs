---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4da6a1b27596f456742f5038a188415c4947035e51f1aa0ad0a3e6644d64fab5
title: Replicate Agentic Commerce Search Indexes and Rules
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_b2c_acs_replication.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_b2c_acs_replication.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1ad4c4ab49d3434c5911748d451a53db791b688ace077dba74d98bde5e56548a
description: Replicate Agentic Commerce Search indexes and merchandising rules to a target instance with the Agentic Commerce Search task. The Search Indexes task still replicates lexical search indexes and doesn’t include Agentic Commerce Search. Search Indexes and Merchandising Rules appear only when Agentic Commerce Search and its replication feature are turned on.
products:
  - Cross Cloud
release: "264"
---
# Replicate Agentic Commerce Search Indexes and Rules

Replicate Agentic Commerce Search indexes and merchandising rules to a target instance with the Agentic Commerce Search task. The Search Indexes task still replicates lexical search indexes and doesn’t include Agentic Commerce Search. Search Indexes and Merchandising Rules appear only when Agentic Commerce Search and its replication feature are turned on.

**Where:** This change applies to B2C Commerce. Agentic Commerce Search is a paid add-on.

**How:** In Business Manager, go to **Administration** | **Replication** | **Data Replication**. Select **Agentic Commerce Search**, and then select **Search Indexes**, **Merchandising Rules**, or both.

To run the same replication from a job, set the site key `agentic_commerce_search` in `datareplicationtasks.json` for the `ExecuteDataReplication` job step. Set the key to `true`, or set `agentic_commerce_search_indexes`, `agentic_commerce_merchandising_rules`, and `all` to `true` or `false`.

#### See Also

- [_Salesforce Help_: Data Replication Tasks in B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_data_replication_tasks.htm&language=en_US)