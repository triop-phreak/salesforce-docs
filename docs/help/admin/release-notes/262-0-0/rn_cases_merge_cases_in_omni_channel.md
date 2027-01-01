---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ec33901204f6166b78367794965d6a1bab78411f919dc4b576ca60bb97c5925e
title: Merge Unopened Duplicate Cases in Omni-Channel Queues (Beta)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_cases_merge_cases_in_omni_channel.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_cases_merge_cases_in_omni_channel.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cd35d4373b932116ee689973386a4ef000d18817e0ec04022204f130588ce84f
description: Resolve duplicate cases more efficiently by merging them even while they are active in an Omni-Channel queue. Previously, you couldn’t merge cases that were currently being routed or assigned, requiring manual intervention to move them out of the queue first. Now, you can allow the merging of duplicate cases that haven't been opened by a rep, reducing backlogs without disrupting active work.
products:
  - Cross Cloud
release: "262"
---
# Merge Unopened Duplicate Cases in Omni-Channel Queues (Beta)

Resolve duplicate cases more efficiently by merging them even while they are active in an Omni-Channel queue. Previously, you couldn’t merge cases that were currently being routed or assigned, requiring manual intervention to move them out of the queue first. Now, you can allow the merging of duplicate cases that haven't been opened by a rep, reducing backlogs without disrupting active work.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-262-0-0-production-enus/e945111b-3e0a-4011-accc-d5949363bfcc/images/icon_note.png)

Note Merge Unopened Duplicate Cases in Omni-Channel Queues is a pilot or beta service that is subject to the Beta Services Terms at [Agreements - Salesforce.com](https://www.salesforce.com/company/legal/) or a written Unified Pilot Agreement if executed by Customer, and applicable terms in the [Product Terms Directory](https://ptd.salesforce.com/). Use of this pilot or beta service is at the Customer’s sole discretion.

**Where:** This change applies to Lightning Experience in Essentials, Group, Professional, Enterprise, Performance, Unlimited, and Developer editions. This change applies only to Enhanced Omni-Channel.

**Why:** Earlier, restrictions prevented merging cases that were in a pending routing or assigned state within Omni-Channel. This limitation often forced users to manually change case ownership or close the Omni-Channel widget to complete a merge. By removing this blocker for unopened cases, support teams can immediately clean up duplicate records as they arrive in the Omni-Channel queue.

**How:** In Setup, search for Case Merge and select **Case Merge**. In the Case Merge setup page, select the option to **Merge unopened duplicate cases that are currently queued in Omni-Channel**. This setting allows your users to merge cases that are assigned to a queue or an agent but haven't been accepted yet, while cases already opened and being worked on by a rep remain protected from merging to prevent work interference.

![The Merge unopened duplicate cases that are currently queued in Omni-Channel (Beta) option in Case Merge setup](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-262-0-0-production-enus/e945111b-3e0a-4011-accc-d5949363bfcc/salesforce_release_notes/images/rn_cases_case_merge_omni-channel.png)