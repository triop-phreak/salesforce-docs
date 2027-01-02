---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8bb37a7fea95763ad5c03ada468b1043d72ded16916968d64b79143379e302b8
title: Avoiding Deadlocks
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-dev/references/v69.0/apex/data/langcon-apex-deadlocks.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/langcon-apex-deadlocks.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: cb62e7d67957cec9725080668175659d0e76c7a2a6fbe1859f2aebc4e5f50258
products:
  - Salesforce Platform
---

# Avoiding Deadlocks

Apex has the possibility of deadlocks, as does any other procedural logic language involving updates to multiple database tables or rows. To avoid such deadlocks, the Apex runtime engine:

1.  First locks sObject parent records, then children.
2.  Locks sObject records in order of ID when multiple records of the same type are being edited.

As a developer, use care when locking rows to ensure that you are not introducing deadlocks. Verify that you are using standard deadlock avoidance techniques by accessing tables and rows in the same order from all locations in an application.
