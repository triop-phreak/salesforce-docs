---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 12fa030bf409e8107b260df65da52eb7182f075a9d7d0f6b3462df60bce0d60e
title: Discover the Process Model with Agents
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/pi_visualize_discover_process_model_agents.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.pi_visualize_discover_process_model_agents.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9adf1e0664a825ae060533703fcf8e283b3a5c93433a1c1c10d3a1725e2cfeb5
description: Use to ask natural language questions about your process map and get AI-generated insights directly in Process Discoverer.
release: "264"
---
# Discover the Process Model with Agents

Use to ask natural language questions about your process map and get AI-generated insights directly in Process Discoverer.

You must have the Use Agentforce permission to use in Process Discoverer.

In Process Discoverer, you can ask questions about your process in plain language without manually configuring overlays or filters. You can ask about performance, bottlenecks, rework, and comparisons—and responds with insights based on the current event log and any active filters.

1. Open your event log in Process Discoverer.
2. Click the **icon in the toolbar to open the panel.**
**- Type your question in the text field and press Enter.
    
    Sample questions you can ask .
    
    - What are the most common activities in this process?
    - Which activity has the longest average duration?
    - How many cases contain rework?
    - What percentage of cases took more than 14 days?
    - Compare cases that started in January versus February.
    
    analyzes the event log and returns an AI-generated response based on the data. It also applies filters or highlights elements on the process map to support the answer.
- Optionally, apply a filter before asking a question to scope the analysis to a specific subset of cases.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-process_intelligence-264-0-0-production-enus/03e69f77-cbc2-4df9-a1af-069bdf4124c6/images/icon_note.png)
    
    Note answers questions based on the currently filtered log. Applying a filter first narrows the scope of the analysis.**