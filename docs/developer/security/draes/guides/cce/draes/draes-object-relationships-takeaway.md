---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b1f89809d38ae977b9dfc9a454a6d121ffeb8745f3bfd78a3955af0db7e2d98c
title: "Takeaway: Tuning Data Relationships and Updates for Performance"
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/security/draes/guides/cce/draes/draes-object-relationships-takeaway.md
canonical_url: https://developer.salesforce.com/docs/platform/draes/guide/draes-object-relationships-takeaway.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 80a06242057a86d883fc80e81d7f43d6b1c7601bf65277ed0bc910ae0ad08803
products:
  - Security
---

# Takeaway: Tuning Data Relationships and Updates for Performance

Understand the performance characteristics of the various maintenance operations that you’re performing and always test substantial data uploads and changes to object relationships in a full copy sandbox that's been recently refreshed so you know what to expect.

Here are some specific suggestions.

-   Use a Public Read Only or Read/Write organization-wide default sharing model for all non-confidential data.
-   To avoid creating parent implicit shares, configure child objects to be Controlled by Parent wherever this configuration meets security requirements.
-   Configure parent-child relationships with no more than 10,000 children to one parent record.
-   If you encounter only occasional locking errors, see if the addition of retry logic is sufficient to solve the problem.
-   Sequence operations on parent and child objects by `ParentID` and ensure that different threads are operating on unique sets of records.
-   Tune your updates for maximum throughput by working with batch sizes, timeout values, Bulk API 2.0, and other performance-optimizing techniques.

