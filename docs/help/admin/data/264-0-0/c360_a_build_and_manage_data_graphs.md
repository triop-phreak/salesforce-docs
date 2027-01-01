---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0018185f644b66d2d156ea1fe4dbd37a2ffa0ccf030b3eb9a5d32da4c6e5b3af
title: Build and Manage Data Graphs
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_build_and_manage_data_graphs.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_build_and_manage_data_graphs.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 46a680c073b41a053381f87062e744c2fedfdd0594dbe37f91f6a10800c1b4c7
description: Create and manage data graphs in Data 360. You can view a data graph using the Data 360 user interface or an API.
products:
  - Data 360
release: "264"
---
# Build and Manage Data Graphs

Create and manage data graphs in Data 360. You can view a data graph using the Data 360 user interface or an API.

To access data graph data, use Data 360 Metadata or Query API.

- **[Create a Data Graph](https://help.salesforce.com/s/articleView?id=data.c360_a_create_a_data_graph.htm&release=264.0.0&type=5)**  
    Before creating a data graph in Data 360, decide which existing data model object (DMO) to use as the primary DMO. The primary DMO determines which related objects you can include in the data graph.
- **[Create a Data Graph from a Data Kit](https://help.salesforce.com/s/articleView?id=data.c360_a_create_a_data_graph_data_kit.htm&release=264.0.0&type=5)**  
    Avoid the time involved in creating a data graph manually by using a data graph from a published data kit. You can deploy a data kit containing data graphs using both managed and unmanaged packages. Changes that you make to the original data graph don’t affect the data graph in the data kit.
- **[Redeploy a Data Kit When Its Data Graph Is Deployed](https://help.salesforce.com/s/articleView?id=data.c360_a_redeploy_datakit_for_dg.htm&release=264.0.0&type=5)**  
    When you redeploy a data kit that contains an already-deployed data graph, Data 360 leaves the data graph unchanged and marks it as successful. This process ensures that the overall data kit deployment succeeds. The data kit version can change between deployments, and the new version might or might not include data graph changes. In either case, the redeployment doesn’t fail.
- **[Add Calculated Insights to a Data Graph](https://help.salesforce.com/s/articleView?id=data.c360_a_add_calculated_insights_to_a_data_graph.htm&release=264.0.0&type=5)**  
    In Data 360, you can include calculated insights in a data graph as long as they’re based on a data model object (DMO) that’s also included in the data graph. The DMO’s primary key field must be configured as a dimension on the calculated insight object (CIO). You can add a CIO only at the root of a data graph. You can’t add a CIO as a child node under another object.
- **[View Data Graph Properties and JSON Structure](https://help.salesforce.com/s/articleView?id=data.c360_a_view_data_graph_metadata.htm&release=264.0.0&type=5)**  
    Use a list view to see data graph properties, including the primary data model object (DMO), data graph status, and structure. Additionally, you can copy a data graph’s JSON structure from its record home page.
- **[Edit a Data Graph](https://help.salesforce.com/s/articleView?id=data.c360_a_edit_a_data_graph.htm&release=264.0.0&type=5)**  
    You can change a data graph’s name and description, associate new data model objects (DMO), and make additive changes to the existing primary and associated DMOs.
- **[Clone a Data Graph](https://help.salesforce.com/s/articleView?id=data.c360_a_clone_a_data_graph.htm&release=264.0.0&type=5)**  
    When you clone a data graph, the clone inherits the data space and primary data model object (DMO) from the original data graph. You can’t change the data space or primary DMO, but you can select different related objects and fields. You can also change the cloned data graph’s name, API name, filter settings, and description.
- **[Delete a Data Graph](https://help.salesforce.com/s/articleView?id=data.c360_a_delete_a_data_graph.htm&release=264.0.0&type=5)**  
    In Data 360, when you delete a data graph, the record’s DMO schema structure and the queryable JSON blob are also deleted. Deleting a data graph removes it and all related data. You can’t undo this action or retrieve a deleted data graph.
- **[Secondary Lookup for Non-Primary-Key Lookups in Data Graphs](https://help.salesforce.com/s/articleView?id=data.c360_a_secondary_lookup_dg.htm&release=264.0.0&type=5)**  
    A secondary lookup is a data graph configuration that retrieves a data graph by a non-primary-key text or number field on any participating data model object (DMO), such as an email address or phone number. Use secondary lookup when your application has a customer's email address or phone number but lacks the primary key of the primary DMO or a participating DMO.
- **[Manage Data Returned in Data Graphs](https://help.salesforce.com/s/articleView?id=data.c360_a_limit_child_records_data_graph.htm&release=264.0.0&type=5)**  
    Filter records and optimize query performance by defining conditions and sort-and-limit settings on related data model objects (DMOs). When you add an engagement category DMO to a data graph, Data 360 applies a recency filter by default. The data graph includes the most recent records for each parent record based on whichever limit is reached first: the record count or the lookback period.