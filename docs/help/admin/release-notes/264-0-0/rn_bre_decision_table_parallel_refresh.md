---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: dc755ae147d45fc032dc7f42452c6a5c4e6e9cd3b98eb8e64c519139a66af740
title: Speed Up Decision Table Refreshes with Parallel Processing and Automatic Incremental Refreshes
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_bre_decision_table_parallel_refresh.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_bre_decision_table_parallel_refresh.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3d93ee9071c2e27d9970602cc51de9dd0d30be411ff9ed44552dd7e1c68f9abc
description: After the full refresh completes on the first activation, decision table refreshes now default to processing only what changed instead of reprocessing the entire dataset. Also multiple tables can refresh at the same time instead of queuing one behind another.
products:
  - Cross Cloud
release: "264"
---
# Speed Up Decision Table Refreshes with Parallel Processing and Automatic Incremental Refreshes

After the full refresh completes on the first activation, decision table refreshes now default to processing only what changed instead of reprocessing the entire dataset. Also multiple tables can refresh at the same time instead of queuing one behind another.

**Where:** This change applies to Lightning Experience in Enterprise, Unlimited, and Developer editions where Business Rules Engine is enabled.

#### See Also

- [_Salesforce Help_: Refresh a Decision Table](https://help.salesforce.com/s/articleView?id=ind.bre_refresh_decision_table.htm&language=en_US)