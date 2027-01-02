---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 66564cb9f0019d837bbc0d4ff4df8c488304c30f56fe33bc560267aab8aa2624
title: Record-Level Locking
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/security/draes/guides/cce/draes/draes-object-relationships-record-level-locking.md
canonical_url: https://developer.salesforce.com/docs/platform/draes/guide/draes-object-relationships-record-level-locking.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2b540f062cf9ed5ef2c889ddb82d3fb567836eb53f3db116050645c4450a1506
products:
  - Security
---

# Record-Level Locking

Many customers regularly upload large amounts of data to the service, and maintain integrations with other systems that update their data in scheduled batches or continuously in real time. Like other transactional systems, Salesforce employs record-level database locking to preserve the integrity of data during these updates.

The locks are held very briefly and don’t present the same performance risks as some of the other organization locks. However, they can still cause updates to fail, so you must still be careful not to run updates to the same collections of records in multiple threads.

In addition to taking this standard precaution, developers and administrators should know that for objects with a master-detail relationship, when you update child records, the system locks the parent and the child records to prevent inconsistencies. For example, updating a child record whose parent has just been deleted in another thread. When objects being processed have a master-detail relationship, two situations in particular pose a risk of producing locking errors.

-   Updates to parent records and their children are being processed simultaneously in separate threads.
-   Updates to child records that have the same parent records are being processed simultaneously in separate threads.

Because Salesforce holds these locks very briefly, customers who experience a small number of locking errors might be able to handle the problem by adding retry logic to their integration code. If you experience frequent locking from integrations and mass updates, sequence batches so that the same records aren’t updated in multiple threads simultaneously.

