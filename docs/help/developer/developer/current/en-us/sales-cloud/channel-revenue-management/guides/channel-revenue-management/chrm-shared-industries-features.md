---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 304ca819fb25286107a3c5e3798a9f120daa051cfd3b6e4d1a01e7ba0503177e
title: Data Processing Engine, Batch Management, and Monitor Workflow Services
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/sales-cloud/channel-revenue-management/guides/channel-revenue-management/chrm-shared-industries-features.md
canonical_url: https://developer.salesforce.com/docs/sales/channel-revenue-management/guide/chrm-shared-industries-features.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 37fbe54ea2e5e2c984b2475c94738bb74d228ebcc2d657267d5a181289ec43d6
products:
  - Sales Cloud
---

# Data Processing Engine, Batch Management, and Monitor Workflow Services

Use Data Processing Engine, Batch Management, and Monitor Workflow Services to define, run, and review automated data jobs. These shared Industries resources are documented in the Industries Common Resources Developer Guide.

Data Processing Engine transforms data in your Salesforce org and writes the results back as new or updated records. Batch Management processes many standard and custom object records in scheduled flows. Monitor Workflow Services tracks each run, including its parts, status, and records that were not processed. These features share a data model, a Tooling API object, a platform event, and business APIs. You can also use metadata and invocable actions to view, create, edit, and run definitions and jobs.

See these topics in the [Industries Common Resources Developer Guide](https://developer.salesforce.com/docs/atlas.en-us.industries_reference.meta/industries_reference/batch.htm).

-   [Data Model](https://developer.salesforce.com/docs/atlas.en-us.industries_reference.meta/industries_reference/batch_data_model.htm)

    Data Processing Engine, Batch Management, and Monitor Workflow Services share this data model of objects and relationships.

-   [Common Tooling API Object](https://developer.salesforce.com/docs/atlas.en-us.industries_reference.meta/industries_reference/batch_common_setup_objects.htm)

    BatchJobDefinition is a Tooling API object shared by Data Processing Engine and Batch Management.

-   [Common Platform Event](https://developer.salesforce.com/docs/atlas.en-us.industries_reference.meta/industries_reference/batch_management_platform_event.htm)

    Use the BatchJobStatusChanged event to notify subscribers after a Batch Management job or a Data Processing Engine definition is processed in a flow.

-   [Common Business APIs](https://developer.salesforce.com/docs/atlas.en-us.industries_reference.meta/industries_reference/batch_management_apis.htm)

    These REST APIs support shared batch processing. Some are also available as Apex classes and methods.

-   [Data Processing Engine](https://developer.salesforce.com/docs/atlas.en-us.industries_reference.meta/industries_reference/data_processing_engine_dev_overview.htm)

    Transform data for standard and custom objects, and write the results back as new or updated records. Use a Tooling API object, a standard object, Metadata API, and an invocable action to view, create, edit, and run definitions.

-   [Batch Management](https://developer.salesforce.com/docs/atlas.en-us.industries_reference.meta/industries_reference/batch_management_dev_overview.htm)

    Process many standard and custom object records in scheduled flows. Use Tooling API objects, a standard object, Metadata API, and an invocable action to view, create, edit, and run jobs.

-   [Monitor Workflow Services](https://developer.salesforce.com/docs/atlas.en-us.industries_reference.meta/industries_reference/monitor_workflow_services_dev_overview.htm)

    Track Data Processing Engine definition runs and Batch Management jobs. After a run, view its parts, status, and the records that were not processed.


