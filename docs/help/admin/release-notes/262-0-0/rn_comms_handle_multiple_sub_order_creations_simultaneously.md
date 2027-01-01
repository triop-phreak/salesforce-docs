---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a0258ace5cc733007db3e24d95a633c07e5ae48da80611ca76f09e4c434fb019
title: Handle Multiple Sub-Order Creations and Submissions Simultaneously
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_comms_handle_multiple_sub_order_creations_simultaneously.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_comms_handle_multiple_sub_order_creations_simultaneously.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8543ee387f38137d6f144924729b5d07d906c88eb1f0e9ce19d5a4d57db2925c
description: Maximize your throughput by processing multiple quote-to-order conversions simultaneously across various business accounts. The system intelligently groups requests by account to allow the simultaneous creation and submission of multiple sub-orders, reducing processing delays.
products:
  - Cross Cloud
release: "262"
---
# Handle Multiple Sub-Order Creations and Submissions Simultaneously

Maximize your throughput by processing multiple quote-to-order conversions simultaneously across various business accounts. The system intelligently groups requests by account to allow the simultaneous creation and submission of multiple sub-orders, reducing processing delays.

**Where:** This change applies to Lightning Experience in Enterprise, Performance, Unlimited, and Developer editions with Enterprise Sales Management.

**How:** To activate this feature, enable parallel order creation, which requires batch sub-order creation as a prerequisite to facilitate parallel processing. The system partitions requests by root business account, processing orders for different accounts concurrently while executing orders within the same account sequentially to prevent conflicts.