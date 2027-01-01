---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 07cd247581d57c2eada38f9e11db163183a06f173a0f1856266a76f4085e76be
title: Data Processing Engine in Public Sector
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/psc_data_processing_engine.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.psc_data_processing_engine.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 46bcce330dee34d75ad4cd7e7fa1ff1a76853665fd7be4f8c51bbd8d9359cdc7
description: Transform large volumes of data by using a robust calculation engine and data-manipulation rules, then roll up the data to Salesforce records.
products:
  - Public Sector
release: "264"
---
# Data Processing Engine in Public Sector

Transform large volumes of data by using a robust calculation engine and data-manipulation rules, then roll up the data to Salesforce records.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.psc_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions, user interfaces, and add-ons that support Public Sector.">View supported product editions</a>.</td></tr></tbody></table>

Designed to automate high-performance, large-volume data processing, Data Processing Engine integrates data from multiple sources, applies transformations like filtering and aggregation, and delivers insights to inform business decisions. Data Processing Engine ensures that data flows smoothly across Salesforce and external systems, giving your users the accurate and up-to-date information they need without having to rely on manual updates or complex coding. Driven by metadata, Data Processing Engine is a visual tool that makes it easy to process data for analysis at scale.

Data Processing Engine is integral to several Public Sector features.

Accounting Subledger uses Data Processing Engine to transform financial transactional data in Salesforce into an accounting format. Set up a Data Processing Engine pipeline to generate accounting data, and use flows or invocable actions to run Accounting Subledger jobs.

Provider Search, which helps caseworkers find suitable care providers for constituents, uses Data Processing Engine to collate data from multiple provider management objects into one searchable object, Benefit Provider Searchable Field. Create and periodically run a Data Processing Engine definition to synchronize the searchable object with the data stored across the multiple provider management objects to ensure that caseworkers always find up-to-date data.

Record Rollups, which make it easy for caseworkers to find information from unrelated objects, such as to visualize and report on household information and to determine benefit eligibility, also use Data Processing Engine. After you create a record rollup definition that specifies the objects, filter conditions, and join conditions you need, configure and run a Data Processing Engine definition and a schedule-triggered flow to activate and sync the definition and aggregate the results.

#### See Also

- [Data Processing Engine](https://help.salesforce.com/s/articleView?id=ind.dpe_intro.htm&language=en_US)
- [Configure and Use Accounting Subledger in Public Sector](https://help.salesforce.com/s/articleView?id=ind.psc_asl_configure_use_accounting_subledger.htm&release=264.0.0&type=5 "Map financial transactional data to Accounting Subledger objects and bring the data into your accounting system of record.")
- [Provider Search](https://help.salesforce.com/s/articleView?id=ind.psc_provider_search.htm&release=264.0.0&type=5 "Set up provider search and help caseworkers find suitable providers who can deliver services to constituents and take actions on the providers. The search experience that caseworkers need varies by the provider type, the information they need to act, and the relevant actions that they can take. Use the Criteria-Based Search and Filter features to design varied provider search experiences by configuring the required search criteria, result fields, and actions for each experience. Customize the predefined provider search configuration or create your own configuration based on it.")
- [Record Rollups in Public Sector](https://help.salesforce.com/s/articleView?id=ind.psc_record_aggregation.htm&release=264.0.0&type=5 "Roll up one object’s records and associate them with the record of an unrelated object to consolidate information and make it easy for users to access information from both objects.")