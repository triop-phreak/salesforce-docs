---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9f1b57d78bec386c63434f5928eddb7bc2348e7f108351392a5f6ed7a5665011
title: Enrich Data Actions in Data 360 with Data Graphs
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_data_actions_data_graph.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_data_actions_data_graph.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b21762a456f4d5d56bcfa2b13a20d270708ca9baa879a9824c89ea19f21bfb2c
description: You can enrich a data action in Data 360 with related data graph attributes by including the data graph as a related object.
products:
  - Data 360
release: "264"
---
# Enrich Data Actions in Data 360 with Data Graphs

You can enrich a data action in Data 360 with related data graph attributes by including the data graph as a related object.

For example, enrich a data action with related data graph attributes such as the service status, customer ID, customer name, and email address data graph attributes. Then, use the enriched data action to send emails to your customers to remind them of their upcoming vehicle service appointments.

When a change event is triggered to a data action target, such as Marketing Cloud Engagement, Webhook, or Salesforce Platform Event, the resulting JSON structure contains the complete payload.

- **[Configure a Data Extension to Store a Data Action Payload](https://help.salesforce.com/s/articleView?id=data.c360_a_data_extension_data_action_payload.htm&release=264.0.0&type=5)**  
    If you’re using a Marketing Cloud Engagement data action target to enrich a data action, configure a data extension to store the data action payload.

#### See Also

- [_Salesforce Help_: Create a Data Action in Data 360](https://help.salesforce.com/s/articleView?language=en_US&id=sf.c360_a_create_a_data_action_in_customer_data_platform.htm)