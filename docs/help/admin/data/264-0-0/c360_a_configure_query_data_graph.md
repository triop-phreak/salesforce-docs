---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c87bbc8270eab33d3c36bd17cb6e01c16dc000b9854e42307e53c795e45887df
title: Configure and Query a Data Graph
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_configure_query_data_graph.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_configure_query_data_graph.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ec8532a03baa20d28f6883988ee8cb6df23c0fca8bc78db65710d6f5321313bb
description: Choose the type, add related objects, and look up a record by its primary key to get a connected JSON view of that record.
products:
  - Data 360
release: "264"
---
# Configure and Query a Data Graph

Choose the type, add related objects, and look up a record by its primary key to get a connected JSON view of that record.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>All Editions</strong> supported by Data 360. See <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_dc_editions.htm&amp;release=264.0.0&amp;type=5" title="Data 360 is available in several supported Salesforce editions. Some Data 360 features also require additional licenses.">Data 360 edition availability</a>.</td></tr></tbody></table>

A data graph gives you a connected JSON view of a primary record. You choose the type when you create it, add the related objects you need, and look up a record once the data graph is active.

## Configure a Data Graph

- Choose the type: Standard or Real-Time is a create-time choice that sets how the data graph stays current. See Choosing Standard or Real-Time.
- Add related objects: The relationship shown in parentheses in the object selector is the join. For your first data graph, start with children of the primary record. See [Data Graph Data Structures](https://help.salesforce.com/s/articleView?id=data.c360_a_data_graph_data_structures.htm&release=264.0.0&type=5 "In Data 360, a data graph is built within a data space and starts from one primary data model object (DMO), which is the foundation of the graph. You can add data from DMOs related to the primary DMO (related objects) and from related calculated insights, as long as the calculated insight is based on a DMO that's also in the data graph. Pick the relationship that matches how your records connect, and each related object joins your data graph the way you intend.").
- Wait for the data graph to become active: Status moves from Processing to Active, and Last Run Status shows Success when the first run finishes. See [Data Graph Statuses](https://help.salesforce.com/s/articleView?id=data.c360_a_data_graph_status.htm&release=264.0.0&type=5 "Each data graph has two separate statuses: a status for metadata and a last run status for materialized data. These statuses work together to provide you with insight into the current configuration and refresh state of a data graph. Use them to monitor the data graph's lifecycle in Data Cloud, identify any issues, and determine if the data graph is ready for querying or further updates.").

For the full steps, see [Create a Data Graph](https://help.salesforce.com/s/articleView?id=data.c360_a_create_a_data_graph.htm&release=264.0.0&type=5 "Before creating a data graph in Data 360, decide which existing data model object (DMO) to use as the primary DMO. The primary DMO determines which related objects you can include in the data graph.").

- **[Look Up a Data Graph Record](https://help.salesforce.com/s/articleView?id=data.c360_a_look_up_data_graph_record.htm&release=264.0.0&type=5)**  
    Look up a record by the primary key of the primary object. That reads the JSON that Data 360 already wrote, which is the pattern data graphs are designed for and the most efficient way to query them.
- **[Check Your First Lookup](https://help.salesforce.com/s/articleView?id=data.c360_a_check_first_lookup.htm&release=264.0.0&type=5)**  
    Look up a known record to verify that the data graph returns what you expect.