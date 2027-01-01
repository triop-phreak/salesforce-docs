---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b6a09fbad3433a17c3ca77042188c63924b38210b41cb2ebb5558d88c9f4f310
title: Get Real-Time Updates on Your Agentforce Data Library Build and Resolve Issues Faster
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_einstein_data_library_build_status.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_einstein_data_library_build_status.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1aa1c7ef5edd28c5c059379b72ae7719fb712cd690c246e2f57dc1fb0cf8424f
description: Track the progress of your Agentforce Data Library build stage by stage, and use links to relevant objects to review and resolve issues faster.
products:
  - Cross Cloud
release: "262"
---
# Get Real-Time Updates on Your Agentforce Data Library Build and Resolve Issues Faster

Track the progress of your Agentforce Data Library build stage by stage, and use links to relevant objects to review and resolve issues faster.

**Where:** Agentforce Data Library is available in Lightning Experience in Enterprise and Unlimited editions with the Einstein for Sales, Einstein for Platform, or Einstein for Service add-on. Agentforce Data Library requires Data 360.

**When:** This change is available starting the week of June 29, 2026.

**How:** When you create a data library, the status card shows each processing stage in sequence: creating data lake objects, mapping data lake objects to data model objects, creating a search index, building a retriever from the search index, and indexing files.

![The status of a data library as it builds with object links.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-262-0-0-production-enus/e945111b-3e0a-4011-accc-d5949363bfcc/salesforce_release_notes/images/rn_agentforce_data_library_status.png)

As each stage completes, the status updates and links to the relevant data artifacts in Data 360. If something goes wrong, you can see exactly which stage failed and navigate directly to the relevant objects to start troubleshooting.

#### See Also

- [_Salesforce Help_: Agentforce Data Library](https://help.salesforce.com/s/articleView?id=ai.data_library_parent.htm&type=5&language=en_US)