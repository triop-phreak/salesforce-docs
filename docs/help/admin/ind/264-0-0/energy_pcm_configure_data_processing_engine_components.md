---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 541a45105c981a5b94b95f7b428a169b9ba721b1e80ee0962d13378cf2c3e2cd
title: Configure Data Processing Engine Components
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/energy_pcm_configure_data_processing_engine_components.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.energy_pcm_configure_data_processing_engine_components.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 44900bf40990a04b0586c89487c24fc65132c28959e59dc16587e1951063a1ad
description: The Data Processing Engine components aggregate the benefit calculations for a program, which appears on the charts in Program Management Console.
products:
  - Energy and Utilities
release: "264"
---
# Configure Data Processing Engine Components

The Data Processing Engine components aggregate the benefit calculations for a program, which appears on the charts in Program Management Console.

Let's look an example using the sample data for Program Manager Console.

When a customer applies for a program, each measure within that program has one or more benefits such as energy savings and incentive budget. A scheduled flow triggers a Data Processing Engine (DPE) component Clean Energy Program Benefit Assignment Aggregator which then calculates the aggregated values of the benefit assignments only for the program and product.

The scheduled flow Clean Energy Program Benefit Assignment Aggregation Scheduler runs once every day. The flow calls the DPE definition for each active Indicator Definition object. The DPE definition uses data from Benefit Assignment, Benefit Type, Indicator Assignment, Indicator Performance Period, and Indicator Result objects, and updates the Indicator Result object.

1. In Setup, use the **Quick Find** box to search for Data Process, and click **Data Processing Engine**.
2. In the Data Processing Engine Definitions list, click **Clean Energy Program Benefit Assignment Aggregator**.
    
    The component opens in Data Processing Engine Builder.
3. Make your changes in the Data Processing Engine Builder.
4. Save your changes.
5. Change the time to trigger the scheduled flow.
    1. From Setup, click **Flows**.
    2. In the list, click **Clean Energy Program Benefit Assignment Aggregation Scheduler**.
    3. Click **Edit** on the Start component, and set the start date, start time, and frequency.
    4. Save your changes.

See Also: [Data Processing Engine](https://help.salesforce.com/s/articleView?id=sf.concept_data_processing_engine.htm&language=en_US)