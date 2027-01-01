---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 98f52f12c81cf995e89f8292ba50b09db9133fdccf8e11c4ef4cb6cf83406660
title: F A Q - Data Stream Prioritization Queue
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/dato_data_prioritize_processing_q_faq.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.dato_data_prioritize_processing_q_faq.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b003dff6f21f08405c4e703c3108125ab6aef37d3d481c3a99a9b50750427c33
description: Here are some questions that may come up when setting priority for your processing tasks.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# F A Q - Data Stream Prioritization Queue

Here are some questions that may come up when setting priority for your processing tasks.

**Q:** **Why is my prioritized task still processing while another task has already been completed?**

A: A prioritized task at the top of the queue can take longer to process than a task lower down in the queue. If a higher priority task doesn't require the same resource as another task, both tasks are processed, and the lower priority task can run faster than a high priority task. The Priority Queue doesn't determine the order in which tasks are completed. The task's priority only determines what happens when two tasks require the same resource.

**Q: Is it possible to precede manually triggered data streams over scheduled tasks?**

A: No. Scheduled processing for data streams is prioritized over manual processing to ensure that they don’t interfere with each other.

**Q: Can I change the priorities of data streams within a task?**

A: No. You can prioritize tasks as a whole, but you can’t prioritize specific data streams within a task.