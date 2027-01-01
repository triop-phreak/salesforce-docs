---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 78d450666ae382017235555ba0372d902b54f3947a9b987a17290c62dc746a91
title: "Takeaway: Tuning Group Membership for Performance"
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/security/draes/guides/cce/draes/draes-group-membership-takeaway.md
canonical_url: https://developer.salesforce.com/docs/platform/draes/guide/draes-group-membership-takeaway.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3f34dc9db968334f3b032d0f427ba2421a1b509485158164996eaea6e88c5b78
products:
  - Security
---

# Takeaway: Tuning Group Membership for Performance

Understand the performance characteristics of the various group maintenance operations that you’re performing. Always test substantial configuration changes in a full copy sandbox that's been recently refreshed so you know what to expect in production.

Here are some specific suggestions.

-   Identify user and group updates that are complex, such as user role and customer or partner account ownership changes, or updates that involve a large amount of associated data. Allow for additional time to process these changes.
-   When making changes to the hierarchy, process changes to the bottom (leaf) nodes first, then move upward to avoid duplicate processing.
-   Limit the number of records of an object owned by a single user to 10,000.
-   Tune your updates for maximum throughput by experimenting with batch sizes and using the bulk API, where possible.
-   Remove redundant paths of access, such as sharing rules that provide access to people who already have it through the hierarchy.
-   Schedule large group membership operations during off-peak hours.
-   Run batch operations in serial mode.

