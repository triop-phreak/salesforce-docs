---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b60c9ef2c1a28c9086b33bd56a6037867b6f86b7e0eb7be09ac94278e15cb56b
title: Batch Data Transforms
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_batch_transform_overview.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_batch_transform_overview.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 412a50f8d98923e8f2199c3ba927f2a1e4685d885c9b1af198d0423835010d2e
description: To transform your data for further usage, such as identity resolution, segmentation, or calculated insights, or to derive insights in Salesforce reports, use a batch data transform. A batch transform is a repeatable series of operations that you can run when data updates. The first time you run a batch data transform, it pulls in data and defines it according to your steps. You can then run a transform manually or set it up to run at scheduled intervals.
products:
  - Data 360
release: "264"
---
# Batch Data Transforms

To transform your data for further usage, such as identity resolution, segmentation, or calculated insights, or to derive insights in Salesforce reports, use a batch data transform. A batch transform is a repeatable series of operations that you can run when data updates. The first time you run a batch data transform, it pulls in data and defines it according to your steps. You can then run a transform manually or set it up to run at scheduled intervals.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/images/icon_note.png)

Note In Salesforce Help: Batch Data Transforms, “field” and “column” are used interchangeably.

A batch data transform represents a high-level view of the flow of data by displaying nodes in a canvas. All your data objects are available on the canvas. For example, you can add more data, manipulate it, and write it to a data object.

The canvas shows the full sequence of operations to your data. Append, aggregate, filter, transform, and join nodes modify the data lake object input. The results are written to a data lake object target. A transform node contains a group of transformations, formulas that you can combine in sequence. Built-in transformations include concatenation and column type conversations. Use a custom formula to combine date, string, numeric operations, window functions, and case statements.

Although the canvas doesn’t show individual data transformations, you can select a transform node to see its transformation details.

You can select a transformation step in the left panel to preview the results of that transformation in the Preview tab. Similarly, you can select any node in the canvas to preview the results of that node.

When you run a batch data transform, it applies the function of each node on the input data and then outputs the results to the specified data object. You can then use that data object as input to other batch data transforms or in downstream processes.

Each batch transform is assigned both a transform name and a definition name. You can use the definition name to identify specific transform definitions and to combine multiple definitions into a single transform.

While you create or edit a transform, the builder header includes **Alerts**, **Search**, **Definitions**, **Settings**, **Run**, and **Schedule**. Alerts and search results open in a side panel, so the canvas stays visible while you investigate an error or review results. Open **Definitions** to view, modify, or delete transform definitions. Open **Settings** to review or update transform settings. Use **Run** or **Schedule** to act on the open transform. Recently Viewed continues to provide **Run Now**, **Schedule**, **Delete**, **Edit**, and **Update Status**.

- **[Access Batch Data Transforms](https://help.salesforce.com/s/articleView?id=data.c360_a_batch_transform_access.htm&release=264.0.0&type=5)**  
    Create and access batch data transforms using the visual in-app builder or custom code.
- **[Set a Currency for a Batch Data Transform](https://help.salesforce.com/s/articleView?id=data.c360_a_currency_for_batch_transform.htm&release=264.0.0&type=5)**  
    To use currency values in a data transform, set a currency. Otherwise, data remains unchanged. This setting converts data with multiple currencies to a single value. For example, if your data includes GBP and USD and you set the currency to USD, then GBP values automatically convert to USD for use in the transform.
- **[Create a Batch Data Transform](https://help.salesforce.com/s/articleView?id=data.c360_a_batch_transform_create.htm&release=264.0.0&type=5)**  
    Create a batch data transform with data lake objects or data model objects by using the in-app builder.
- **[Connection-Scoped Transform Deployment](https://help.salesforce.com/s/articleView?id=data.c360_a_connection_scoped_transform_deploy.htm&release=264.0.0&type=5)**  
    A transform packaged in a data kit reads from data lake objects that belong to one connector type and one connection. When you install the data kit, Data 360 resolves that connection and deploys an independent copy of the transform for it.
- **[Work with Nodes in Batch Data Transforms](https://help.salesforce.com/s/articleView?id=data.c360_a_batch_transform_nodes_overview.htm&release=264.0.0&type=5)**  
    Batch data transforms provide nodes that allow you to bring in data, transform it, and write the results to a target. You add nodes in the canvas. String together multiple nodes to sequentially change the flow of the data. A batch data transform can have multiple Input and Output nodes along with multiple Append, Join, Aggregate, Filter, Transform, and Update nodes.
- **[Build Batch Data Transforms](https://help.salesforce.com/s/articleView?id=data.c360_a_batch_transform_build.htm&release=264.0.0&type=5)**  
    Ensure that you're getting the most out of your batch data transforms by keeping the following guidelines and recommendations in mind.
- **[Run a Batch Data Transform](https://help.salesforce.com/s/articleView?id=data.c360_a_batch_transform_run.htm&release=264.0.0&type=5)**  
    Run a batch data transform for the first time to create the data. Run it again to update it with the latest data.
- **[Check Batch Data Transform Status](https://help.salesforce.com/s/articleView?id=data.c360_a_batch_transform_status.htm&release=264.0.0&type=5)**  
    After you’ve created at least one batch data transform, clicking the Data Transforms tab leads you to the Recently Viewed screen, where you can view a data transform's status.
- **[Keyboard Shortcuts](https://help.salesforce.com/s/articleView?id=data.c360_a_batch_transform_keyboard.htm&release=264.0.0&type=5)**  
    Perform basic actions from your keyboard in the builder while you create or edit a transform.
- **[Create and Manage Batch Data Transforms with the Transform Agent](https://help.salesforce.com/s/articleView?id=data.c360_a_create_manage_batch_data_transform_agent.htm&release=264.0.0&type=5)**  
    The Transform Agent turns natural-language requests, such as populating empty fields, creating calculated columns, or formatting data, into SQL-driven transforms targeting a data lake object (DLO) or data model object (DMO). It builds, runs, monitors, and manages those transforms. That's a faster path than building every node on the canvas for batch data transforms.