---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2c8cd013b8c2e830c3dbcb9a0f11a940a22c06c61cd73d85d3a26afde535d641
title: Data Processing Engine and Monitor Workflow Services
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/dpe-overview.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/dpe-overview.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0a0d79216f7b3aceb363c94ead303041aa1158fbd71e9eb548b0ac9e3b02e9b7
products:
  - Financial Services
---

# Data Processing Engine and Monitor Workflow Services

Data Processing Engine helps you transform data that's available in your Salesforce org and write back the transformation results as new or updated records. You can transform the data for standard and custom objects using Data Processing Engine definitions. After you activate a Data Processing Engine definition, you can run it. Each run can be tracked using Monitor Workflow Services.

|Required Editions|
|-----------------|
|Available in: Lightning Experience|
|Available in: Data Processing Engine is available with Enterprise, Unlimited, and Performance Editions with the Financial Services Cloud, Loyalty Management, or Rebate Management. Data Processing Engine isn’t available for Salesforce orgs in Government Cloud or Government Cloud Plus.|

Here's the data model for Data Processing Engine and Monitor Workflow Services:

![Data model diagram of Data Processing Enginr and Monitor Workflow Services.](https://developer.salesforce.com/media/fsc-dev-guide/dpe_data_model.png)

Here is the list of developer resources you can use for Data Processing Engine:

-   Standard Object

    -   [BatchCalcJobDefinitionView](https://developer.salesforce.com/docs/atlas.en-us.industries_reference.meta/industries_reference/sforce_api_objects_batchcalcjobdefinitionview.htm)
-   Setup Objects


    -   [BatchCalcJobDefinition](https://developer.salesforce.com/docs/atlas.en-us.industries_reference.meta/industries_reference/tooling_api_objects_batchcalcjobdefinition.htm)
    -   [BatchJobDefinition](https://developer.salesforce.com/docs/atlas.en-us.industries_reference.meta/industries_reference/tooling_api_objects_batchjobdefinition.htm)
    To know more about setup objects, see the [Tooling API Developer Guide](https://developer.salesforce.com/docs/atlas.en-us.api_tooling.meta/api_tooling/intro_api_tooling.htm).

-   Invocable Actions

    -   [dataProcessingEngineAction](https://developer.salesforce.com/docs/atlas.en-us.industries_reference.meta/industries_reference/dpe_actions_run_data_processing_engine.htm)
-   Platform Event

    -   [BatchJobStatusChangedEvent](https://developer.salesforce.com/docs/atlas.en-us.industries_reference.meta/industries_reference/sforce_api_objects_batchjobstatuschangedevent.htm)

Here is the list of standard objects for Monitor Workflow Services:

-   [BatchJob](https://developer.salesforce.com/docs/atlas.en-us.industries_reference.meta/industries_reference/sforce_api_objects_batchjob.htm)
-   [BatchJobPart](https://developer.salesforce.com/docs/atlas.en-us.industries_reference.meta/industries_reference/sforce_api_objects_batchjobpart.htm)
-   [BatchDataPartFailedRecord](https://developer.salesforce.com/docs/atlas.en-us.industries_reference.meta/industries_reference/sforce_api_objects_batchjobpartfailedrecord.htm)

To know more about Data Processing Engine, see the [Data Processing Engine help](https://help.salesforce.com/articleView?id=concept_data_processing_engine.htm).

