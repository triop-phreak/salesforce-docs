---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1228adf0ad0bbe98bf44397c43fd8925a91cdb80bd3f5dabd141d08caccf35d2
title: F A Q - Data Stream Prioritization Queue in MDP
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mcidp_data_prioritize_processing_q_faq.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mcidp_data_prioritize_processing_q_faq.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 719b0491f22e25dfc11bcfa894cec40e0b0bbfe8e312d5d5de7349f275cd8ec0
description: Here are some questions that may come up when setting priority for your processing tasks.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# F A Q - Data Stream Prioritization Queue in MDP

Here are some questions that may come up when setting priority for your processing tasks.

**Q:** **Why is my prioritized task still processing while another task has already been completed?**

A: A prioritized task at the top of the queue can take longer to process than a task lower down in the queue. If a higher priority task doesn't require the same resource as another task, both tasks are processed, and the lower priority task can run faster than a high priority task. The Priority Queue doesn't determine the order in which tasks are completed. The task's priority only determines what happens when two tasks require the same resource.

**Q: Is it possible to precede manually triggered data streams over scheduled tasks?**

A: No. Scheduled processing for data streams is prioritized over manual processing to ensure that they don’t interfere with each other.

**Q: Can I change the priorities of data streams within a task?**

A: No. You can prioritize tasks as a whole, but you can’t prioritize specific data streams within a task.