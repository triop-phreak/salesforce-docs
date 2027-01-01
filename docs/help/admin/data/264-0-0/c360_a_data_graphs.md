---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4f6e9df1baebcc29111fef68d866cf6a3824c9f7cf5c9f144a8c021c11df1138
title: Data Graphs
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_data_graphs.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_data_graphs.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1a7e5347bb8a7d8142d3e2547d72fe0fef7341ef9e86e762450214a4a7f53949
description: A data graph is a prebuilt, read-only view of one primary record, such as a customer, assembled from related Data Model Objects (DMOs) in Data 360. Because Data 360 prepares the data ahead of time, applications, flows, and agents can retrieve what they need in fewer steps, and queries return quickly.
products:
  - Data 360
release: "264"
---
# Data Graphs

A data graph is a prebuilt, read-only view of one primary record, such as a customer, assembled from related Data Model Objects (DMOs) in Data 360. Because Data 360 prepares the data ahead of time, applications, flows, and agents can retrieve what they need in fewer steps, and queries return quickly.

Use a data graph to build a complete view of a business entity, such as a customer or a product. To build one, you choose a primary DMO and the fields you want from it and from related DMOs. A data graph can include fields from the primary DMO and its related DMOs, including DMOs that result from identity resolution. It can also include calculated insights and segment data. Data 360 combines these fields into a single record for each primary record, so you get one complete view per customer, product, or other entity. For example, a customer data graph can give an agent a person's profile, orders, and segment membership in a single retrieval.

You can view your data graphs in Salesforce Lightning Experience using [Data Explorer](https://help.salesforce.com/s/articleView?id=data.c360_a_data_explorer.htm&release=264.0.0&type=5 "With Data Explorer, you can validate data lake objects, data model objects, calculated insights, and data graphs to ensure that your data and formulas are accurate.") and [Query Editor](https://help.salesforce.com/s/articleView?id=data.c360_a_query_editor.htm&release=264.0.0&type=5 "With the Data 360 Query Editor, you can directly query harmonized customer data using Data 360 SQL (Structured Query Language). You can build queries on Data Lake Objects (DLOs), Data Model Objects (DMOs), Calculated Insights Objects (CIOs), and data graphs."). You can directly query your data graph using the [Data 360 Metadata API](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/data-cloud-query-api-reference/c360a-api-metadata-api.html) and [Query API](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/data-cloud-query-api-reference/c360a-api-data-graphs-overview.html). You can also use this combined data in other Salesforce applications and operations.

- **[Standard vs. Real-Time Data Graphs](https://help.salesforce.com/s/articleView?id=data.c360_a_standard_vs_real_time_data_graphs.htm&release=264.0.0&type=5)**  
    Choose the type that matches how fresh your data needs to be and how your objects relate. You make this choice when you create the data graph, and the type and its refresh mechanism stay with that data graph. If your needs change, create a new data graph with the type that fits.
- **[Data Graph Data Structures](https://help.salesforce.com/s/articleView?id=data.c360_a_data_graph_data_structures.htm&release=264.0.0&type=5)**  
    In Data 360, a data graph is built within a data space and starts from one primary data model object (DMO), which is the foundation of the graph. You can add data from DMOs related to the primary DMO (related objects) and from related calculated insights, as long as the calculated insight is based on a DMO that's also in the data graph. Pick the relationship that matches how your records connect, and each related object joins your data graph the way you intend.
- **[Data Graph Relationship Types](https://help.salesforce.com/s/articleView?id=data.c360_a_data_graph_relationship_types.htm&release=264.0.0&type=5)**  
    The related-object selector shows the joining keys in parentheses next to each option. This selection determines which of three cases Data 360 treats the object as, and each case updates on its own rhythm during refresh. If a related node is empty even though both objects have data, check the joining keys first.
- **[Billing Considerations for Data Graphs](https://help.salesforce.com/s/articleView?id=data.c360_a_billing_considerations_for_data_graphs.htm&release=264.0.0&type=5)**  
    Use of data graphs impacts the consumption of credits per usage types. A data graph creates a transform at the backend and appears in Digital Wallet under those usage types.
- **[Streaming Data Graphs](https://help.salesforce.com/s/articleView?id=data.c360_a_streaming_dg.htm&release=264.0.0&type=5)**  
    Use streaming data graphs to automatically refresh your data when underlying data changes. Streaming refresh reduces latency, removes the need for scheduling, and provides more predictable refresh behavior.
- **[Real-Time Data Graphs](https://help.salesforce.com/s/articleView?id=data.c360_a_real_time_data_graphs.htm&release=264.0.0&type=5)**  
    A real-time data graph gives you the freshest view of a primary record by combining two parts behind one screen. A real-time overlay applies changes in milliseconds, and a background lakehouse graph keeps every other source current.
- **[Configure and Query a Data Graph](https://help.salesforce.com/s/articleView?id=data.c360_a_configure_query_data_graph.htm&release=264.0.0&type=5)**  
    Choose the type, add related objects, and look up a record by its primary key to get a connected JSON view of that record.
- **[Build and Manage Data Graphs](https://help.salesforce.com/s/articleView?id=data.c360_a_build_and_manage_data_graphs.htm&release=264.0.0&type=5)**  
    Create and manage data graphs in Data 360. You can view a data graph using the Data 360 user interface or an API.
- **[Control Data Graph Access](https://help.salesforce.com/s/articleView?id=data.c360_a_dg_granular_gov.htm&release=264.0.0&type=5)**  
    Data graph governance in Data 360 controls how you access data by enforcing permissions at the object and field levels, so you see only the data you’re permitted to access. Governance policies are defined using tags inherited from source data model objects (DMOs) and applied to the data graph.
- **[Data Graph Refresh Overview](https://help.salesforce.com/s/articleView?id=data.c360_a_data_graph_refresh_overview.htm&release=264.0.0&type=5)**  
    Choose the write path that keeps your data graph current: streaming, an incremental or full rebuild schedule, or a real-time overlay.
- **[Data Graph Statuses](https://help.salesforce.com/s/articleView?id=data.c360_a_data_graph_status.htm&release=264.0.0&type=5)**  
    Each data graph has two separate statuses: a status for metadata and a last run status for materialized data. These statuses work together to provide you with insight into the current configuration and refresh state of a data graph. Use them to monitor the data graph's lifecycle in Data Cloud, identify any issues, and determine if the data graph is ready for querying or further updates.
- **[Advanced Configuration for Data Graphs](https://help.salesforce.com/s/articleView?id=data.c360_adv_conf_data_graphs.htm&release=264.0.0&type=5)**  
    In Data 360, advanced configuration for data graphs allows you to customize the data graph beyond the default settings.

#### See Also

- [_Data 360 Query Guide_: Data Graphs REST API Reference](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/data-cloud-query-api-reference/c360a-api-data-graphs-overview.html)