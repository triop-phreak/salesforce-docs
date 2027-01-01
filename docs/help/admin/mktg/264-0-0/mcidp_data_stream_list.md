---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 69a297518c6acd677cd2e11d729d41911362b70d0f2c68aabb100879ebca5b54
title: Data Stream List
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mcidp_data_stream_list.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mcidp_data_stream_list.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d6606bf93e58891500cbd7c7d6dfcc0fc10369447f217e7f458a8c3858723240
description: View, manage, and create data streams from the Data Stream List, in the Import tab.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# Data Stream List

View, manage, and create data streams from the Data Stream List, in the Import tab.

From the Data Stream List you can:

- View and manage data streams in your workspace, for example edit, process, and delete data streams
- Create data streams.
- View additional data stream information such as, source, status, and last run time.
- View the execution history, statistics, and mapping information.
- Apply additional actions such as, export statistics and modify the source file path.
- Use the filters to narrow your search and get results with minimal processing time.

- **[MDP Manage Data Streams](https://help.salesforce.com/s/articleView?id=mktg.mcidp_data_manage.htm&release=264.0.0&type=5)**  
    After you create data streams, they appear in the data streams list. Here you can create new data streams, edit existing data streams, view history logs, create templates, and more.
- **[Data Stream Templates in MDP](https://help.salesforce.com/s/articleView?id=mktg.mcidp_data_templates.htm&release=264.0.0&type=5)**  
    Use data stream templates to create a mapping template that you can replicate to create data streams. Store the template on the workspace or account level. You can share data stream templates between workspaces and accounts. The data stream template saves formulas used in the original data stream.
- **[Prioritize Processing Tasks in MDP](https://help.salesforce.com/s/articleView?id=mktg.mcidp_data_prioritize_processing_q.htm&release=264.0.0&type=5)**  
    Use the processing queue to prioritize your data stream processing tasks. With the processing queue, you can drag an urgent task to the top of the queue to prioritize it over other tasks. In the processing queue, a task is a collection of data streams with the same date range, triggered to process together. By default, all scheduled tasks, regardless of their date range, are grouped as one task that takes precedence over any manually triggered tasks. The Processing Queue doesn’t determine the order in which processing tasks are executed, and it doesn’t guarantee that prioritized data streams are completed first. Rather, the Priority Queue ensures that the prioritized task receives priority if any tasks compete for the same resources. However, if the tasks don’t compete for the same resources, the tasks can be processed simultaneously.