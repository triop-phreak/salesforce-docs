---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 82639a3de1fad72e06e9bee56de5213b4678dacda310a0b2092ec8998b36173d
title: Data Cloud Experiences for Connected Assets
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/ca_setup_workflow.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.ca_setup_workflow.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f5abd4a628be7acb6ef78bb7e9e526ffef9aa945c394738d65ddece11b5a952c
description: Connect, unify, and analyze the data for your connected assets at scale by using Data Cloud. Harmonize, query, and segment asset usage and operations data in a standard data model. Ingest asset operations data from different systems such as telematics providers. Analyze multidimensional metrics for assets, such as asset lifetime value, asset case load, and critical events. Get your Data Cloud implementation up and running by installing the Asset Management Starter data kit. Visualize data that's stored in Data Cloud to improve asset uptime and identify potential faults.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Data Cloud Experiences for Connected Assets

Connect, unify, and analyze the data for your connected assets at scale by using Data Cloud. Harmonize, query, and segment asset usage and operations data in a standard data model. Ingest asset operations data from different systems such as telematics providers. Analyze multidimensional metrics for assets, such as asset lifetime value, asset case load, and critical events. Get your Data Cloud implementation up and running by installing the Asset Management Starter data kit. Visualize data that's stored in Data Cloud to improve asset uptime and identify potential faults.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Automotive Cloud, Communications Cloud, Consumer Goods, Energy and Utilities Cloud, Manufacturing Cloud, and Media Cloud. <a href="https://help.salesforce.com/s/articleView?id=xcloud.ca_editions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported products and editions for Connected Assets features.">View edition availability</a>.</td></tr></tbody></table>

Understand the privacy and consent requirements before you set up Data Cloud in your org. See [Ethics, Privacy, and Consent](https://help.salesforce.com/s/articleView?id=data.c360_a_consumer_rights.htm&type=5&language=en_US).

You can use Data Cloud with Connected Assets for these purposes.

- Harmonize data on asset operations and asset operator behavior by using the asset telematics data model objects. Track metrics such as asset temperature, pressure, vibrations, usage, output power, and activation status.
- Analyze asset operator behavior by tracking metrics such as phone usage, smoking, and idling. To identify trends from this data, you can create reports, segments, and calculated insights.
- Segment asset condition and output metrics to optimize asset maintenance schedules and maximize asset output.
- Track metrics on asset fleet and trip metrics to make data-driven decisions on asset operations.

- **[Set Up Data Cloud for Connected Assets](https://help.salesforce.com/s/articleView?id=xcloud.ca_dcv_prerequisites.htm&release=264.0.0&type=5)**  
    Complete the basic setup required to model, store, and use asset data in Data Cloud. You must set up Data Cloud, enable the required features, connect Data Cloud to your Salesforce CRM org, and configure the security permissions.
- **[Ingestion of Connected Assets Data into Data Cloud](https://help.salesforce.com/s/articleView?id=xcloud.ca_dcv_ingest_data.htm&release=264.0.0&type=5)**  
    To ingest asset data into Data Cloud, connect your external data sources to Data Cloud. For example, you can bring in data from your telematics providers to proactively asset performance and analyze asset operator performance. You can also bring in data from telematics provider systems, diagnostics systems, and systems that store sensor, machine, and production line operations data.
- **[Connected Assets Data Model Objects](https://help.salesforce.com/s/articleView?id=xcloud.ca_dcv_dmos.htm&release=264.0.0&type=5)**  
    Model and store information on asset operations, operator behavior, types of faults, and other asset data in Data Cloud by using data model objects (DMOs). The Salesforce Standard Data Model SSOT package contains asset telematics data model objects that companies use to store data for assets. Use the asset data for segmentation, activation, analytics, or any other operation in Data Cloud.
- **[Asset Management Starter Data Kit for Connected Assets](https://help.salesforce.com/s/articleView?id=xcloud.ca_dc_datakit_asset_management_starter.htm&release=264.0.0&type=5)**  
    Get a head start in your Data Cloud implementation for Connected Assets by installing the Asset Management Starter data kit. The data kit includes preconfigured data streams and calculated insights that help you unify and analyze data related to asset revenue and services. Install the data kit in your org, deploy the data streams, and activate the calculated insights.
- **[Data Cloud Metrics Visualization for Connected Assets](https://help.salesforce.com/s/articleView?id=xcloud.ca_datacloudmetricsvisualisation.htm&release=264.0.0&type=5)**  
    Analyze patterns and identify trends on asset operations and health by helping teams visualize the asset data stored in Data Cloud. Use predefined Flexcards to configure the data source and visualization properties based on your implementation of Data Cloud and your business needs. Add the flexcards to the required record pages and specify the properties using the Lightning App Builder.