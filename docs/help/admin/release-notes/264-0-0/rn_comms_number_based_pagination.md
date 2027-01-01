---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 858aff46297ee4fa54ae738245bd6d974e20a6ad2da339dbdf21067000136c65
title: Navigate High-Volume Enterprise Sales Management Records with Number-Based Pagination
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_comms_number_based_pagination.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_comms_number_based_pagination.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ec8c43441c43261e30439029f22013a2c882e238de19738149f1293266660b71
description: Handle large location and subscriber datasets in the Locations and Summary tabs with number-based pagination designed for enterprise quotes. Users can move through thousands of records while preserving familiar UI behaviors and existing error handling patterns. Custom implementations can keep current pagination UI patterns while still benefiting from core back-end improvements.
products:
  - Cross Cloud
release: "264"
---
# Navigate High-Volume Enterprise Sales Management Records with Number-Based Pagination

Handle large location and subscriber datasets in the Locations and Summary tabs with number-based pagination designed for enterprise quotes. Users can move through thousands of records while preserving familiar UI behaviors and existing error handling patterns. Custom implementations can keep current pagination UI patterns while still benefiting from core back-end improvements.

**Where:** This change applies to Lightning Experience in Enterprise, Performance, Unlimited, and Developer editions with Enterprise Sales Management.

**How:** From Setup, enter CPQ Configuration Setup in the Quick Find box, select `ESMBulkPaginationEnabled`, and set its value to `true`.