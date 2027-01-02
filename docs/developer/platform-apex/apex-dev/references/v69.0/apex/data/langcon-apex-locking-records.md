---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ffba8151830d9c7825b08123711bd5ee626d178c8756d5325495484437cddb9f
title: Locking Records
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-dev/references/v69.0/apex/data/langcon-apex-locking-records.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/langcon-apex-locking-records.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a889b19a8e9dec73e9cf67c1287a2cb3e0725c0c1a7891fe7ca7d1c3c2d57661
products:
  - Salesforce Platform
---

# Locking Records

When an sObject record is locked, no other client or user is allowed to make updates either through code or the Salesforce user interface. The client locking the records can perform logic on the records and make updates with the guarantee that the locked records won’t be changed by another client during the lock period.

- **[Locking Statements](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/langcon-apex-locking-statements.md)**


    In Apex, you can use `FOR UPDATE` to lock sObject records while they’re being updated in order to prevent race conditions and other thread safety problems.

- **[Locking in a SOQL For Loop](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/langcon-apex-locking-soql-for-loop.md)**

- **[Avoiding Deadlocks](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/langcon-apex-deadlocks.md)**
