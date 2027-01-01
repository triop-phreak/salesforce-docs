---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 059dcf8231a5d64e70166814adcbf3d99c26dc076642b9d6f15ad7b579183488
title: Connect Your Data
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/pi_connect.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.pi_connect.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 17ed3345f340f6793ffecf075e1725c322d001c05ba344f29984f963b060b640
description: Before you can analyze a business process, bring its data into Apromore as an event log—a record of how the process runs across all its cases and events. You can upload a file, import a Data 360 object, connect a data pipeline, or pull data directly from your Salesforce clouds.
products:
  - Data 360
release: "264"
---
# Connect Your Data

Before you can analyze a business process, bring its data into Apromore as an event log—a record of how the process runs across all its cases and events. You can upload a file, import a Data 360 object, connect a data pipeline, or pull data directly from your Salesforce clouds.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: All Editions of Salesforce supported by <span>Apromore</span>.</td></tr></tbody></table>

Apromore helps you analyze and improve your business processes.

Each time you run a process, that single run is a case—one order, one customer, or one ticket. Within a case, each step is an event, such as Order Created or Payment Processed. As your systems carry out these steps, they record the details as data.

An event log gathers that data into one table that shows how your process actually runs across all its cases and events. The event log is what Apromore reads to analyze your process, so the first step is to bring your process data in as an event log.

The event log captures two kinds of detail. A case attribute is a property that stays the same across all events in a case, such as the region, product type, or customer segment for an order. An event attribute is a property that can change from one event to the next within a case, such as the person who performed a step or the system that recorded it.

Alongside event logs, you can bring in process models. A process model is a formal diagram that represents how a process works, whether as-is, the way the process runs today, or to-be, the way you want the process to run. You upload a process model as a .bpmn file, or Apromore discovers one from an event log. Unlike a process map, which shows the paths and timing observed in an event log, a process model adds the rules that govern how work flows, such as decision points and parallel paths.

Apromore is built on Data 360. Your process data is stored and managed in Data 360, so the data sits alongside your other Salesforce data and is ready to analyze as soon as you import it. You work with the data as an event log, and Data 360 handles the underlying storage and processing.

How you bring in data depends on where the data lives and how often the data changes. If your data is ready to analyze as a one-time source, upload a file. If your data is already modeled in Data 360, import a data model object. If your data lives in a source system and changes over time, connect a data pipeline to keep your event log current. To build event logs from your Salesforce clouds without setting up a pipeline, connect a native Salesforce source. When you create an event log, you become its owner, and you control who else can view, edit, or share the log.

- **[Upload a File](https://help.salesforce.com/s/articleView?id=data.pi_connect_upload_files.htm&release=264.0.0&type=5)**  
    Add an event log or process model from your local files to the Apromore workspace to analyze your business processes or run simulations.
- **[Import a Data Lake Object](https://help.salesforce.com/s/articleView?id=data.pi_connect_import_dmo.htm&release=264.0.0&type=5)**  
    Import an existing Data 360 data lake object as an event log so that you analyze process data that's already modeled in your org, without uploading a file. You can keep the event log in sync with the source object so that it updates as the underlying data changes.
- **[Configure the Event Log Schema](https://help.salesforce.com/s/articleView?id=data.pi_connect_configure_schema.htm&release=264.0.0&type=5)**  
    Map the columns of an event log to process attributes, set their data formats, and configure encoding in the Configure schema window so that Apromore imports your log correctly.
- **[Data Pipelines in Apromore](https://help.salesforce.com/s/articleView?id=data.pi_connect_data_pipelines.htm&release=264.0.0&type=5)**  
    When your event log changes over time, connect a data pipeline to keep downstream data up to data. A pipeline extracts data from one or more sources, shapes it into the required format by using a block-based builder, and loads it into an event log on a schedule you set. Apromore keeps your analysis up-to-date with the latest data.
- **[Connect Salesforce Sources](https://help.salesforce.com/s/articleView?id=data.pi_connect_salesforce.htm&release=264.0.0&type=5)**  
    Build an event log from your Salesforce data without defining complex and technical pipelines. The pipeline wizard composes a process event log directly from Salesforce Clouds, Salesforce Flow, or Regrello.
- **[Connect Regrello with Apromore](https://help.salesforce.com/s/articleView?id=data.pi_connect_agentforce_operations.htm&release=264.0.0&type=5)**  
    Analyze processes that run in Regrello directly in Apromore without writing code or manually exporting data.
- **[Flow Integration with Apromore](https://help.salesforce.com/s/articleView?id=data.pi_connect_salesforce_flow_about.htm&release=264.0.0&type=5)**  
    To find bottlenecks and deviations in an orchestrated flow process, build an event log from its execution data. Apromore uses a predefined schema to map columns automatically. Apromore creates the event log when you turn on execution data ingestion in Salesforce Flow.