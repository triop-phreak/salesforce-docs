---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: aaf21ab4441cd25e8867d98ea973f77927336c737ec1b7e4333cc09815c17918
title: Prioritize Processing Tasks in MDP
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mcidp_data_prioritize_processing_q.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mcidp_data_prioritize_processing_q.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e46697d8a851a445b6dde2521f90ce7c2b7c12cb35ef68292c9e95e07523fb74
description: Use the processing queue to prioritize your data stream processing tasks. With the processing queue, you can drag an urgent task to the top of the queue to prioritize it over other tasks. In the processing queue, a task is a collection of data streams with the same date range, triggered to process together. By default, all scheduled tasks, regardless of their date range, are grouped as one task that takes precedence over any manually triggered tasks. The Processing Queue doesn’t determine the order in which processing tasks are executed, and it doesn’t guarantee that prioritized data streams are completed first. Rather, the Priority Queue ensures that the prioritized task receives priority if any tasks compete for the same resources. However, if the tasks don’t compete for the same resources, the tasks can be processed simultaneously.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# Prioritize Processing Tasks in MDP

Use the processing queue to prioritize your data stream processing tasks. With the processing queue, you can drag an urgent task to the top of the queue to prioritize it over other tasks. In the processing queue, a task is a collection of data streams with the same date range, triggered to process together. By default, all scheduled tasks, regardless of their date range, are grouped as one task that takes precedence over any manually triggered tasks. The Processing Queue doesn’t determine the order in which processing tasks are executed, and it doesn’t guarantee that prioritized data streams are completed first. Rather, the Priority Queue ensures that the prioritized task receives priority if any tasks compete for the same resources. However, if the tasks don’t compete for the same resources, the tasks can be processed simultaneously.

- **[Prioritize a Task in the Processing Queue in MDP](https://help.salesforce.com/s/articleView?id=mktg.mcidp_data_prioritize_processing_task.htm&release=264.0.0&type=5)**  
    Prioritize your data stream processing tasks by organizing them in the queue based on priority. Place the task at the top of the queue for the highest priority. Priority is allocated based on the placement of the tasks in the queue.
- **[F A Q - Data Stream Prioritization Queue in MDP](https://help.salesforce.com/s/articleView?id=mktg.mcidp_data_prioritize_processing_q_faq.htm&release=264.0.0&type=5)**  
    Here are some questions that may come up when setting priority for your processing tasks.