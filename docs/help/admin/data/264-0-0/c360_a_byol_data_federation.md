---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b75308d3d1372927fa97d35d9611eb3f4b9c8d996a71884ec07ac0c0fdfcc28b
title: Zero Copy Data Federation
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_byol_data_federation.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_byol_data_federation.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 506cfc6b49f829f9ecf3e89db50891ae7b52df2c7dccdc57b0c31335e5580e68
description: The Data 360 zero copy data federation is the process of querying data from multiple, physically distinct data sources. This approch allows users to treat disparate systems as a single logical system, called a federation, while maintaining the autonomy of each system. Importantly, data federation avoids duplicating data across system boundaries.
products:
  - Data 360
release: "264"
---
# Zero Copy Data Federation

The Data 360 zero copy data federation is the process of querying data from multiple, physically distinct data sources. This approch allows users to treat disparate systems as a single logical system, called a federation, while maintaining the autonomy of each system. Importantly, data federation avoids duplicating data across system boundaries.

![Zero Copy Data Federation Flow](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/c360_a_byol_data_federation.png)

Each system involved in data federation consists of two primary components: the storage component and the compute component. The storage component is tasked with storing the data, while the compute component is responsible for querying data stored in the storage component. In some systems, the underlying data is organized using an open table format.

Data 360 supports data federation through two methods:

- Query Federation (Compute): When you launch a workflow that requires data from an external system, Data 360 sends SQL queries to the external system's compute engine. The external system executes the query and returns the relevant records to the workflow in Data 360. The records aren't retained after the work flow is complete.
- File Federation (Storage): Data 360 directly queries external storage systems, provided the data is organized using a supported open table format. Data 360 uses its own query engine (and compute) to get the necessary records for the workflow. Similar to query federation, the records aren't retained after the workflow is complete.

Regardless of whether data is ingested or federated, Data 360 creates a Data Lake Object (DLO). However, when using a zero copy connector, the DLO doesn't contain any actual data and acts as a pointer to the external physical table. Hence, DLOs created via zero copy connectors are called as external or virtual DLOs.

- **[Caching or Acceleration in Data Federation](https://help.salesforce.com/s/articleView?id=data.c360_a_accelerated_data_lake_objects.htm&release=264.0.0&type=5)**  
    Caching retrieves data from the external source and temporarily stores it in a data lake object in Data 360. When you enable acceleration while creating a data stream, you turn on caching. We recommend caching when accessing large data sets or when data changes frequently. You can refresh the cached data at your preferred frequency.
- **[Compare Data Federation Methods](https://help.salesforce.com/s/articleView?id=data.c260_a_data_federation_compare_methods.htm&release=264.0.0&type=5)**  
    Data can be federated via live queries, accelerated queries to the local data cache, or via file federation. Each option supports different use cases. Performance, data freshness, and credit consumption considerations vary.
- **[Billing Considerations for Data Federation](https://help.salesforce.com/s/articleView?id=data.c360_a_billing_considerations_for_data_federation.htm&release=264.0.0&type=5)**  
    Data Federation uses Data 360 to query and activate external warehouse data without copying it. Use of Data Federation impacts the consumption of credits in these usage types.

#### See Also

- [_Salesforce Developers_: Data 360 Integrations Guide](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-data-cloud-integrations.html)
- [_Salesforce Developers_: Amazon Redshift](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-redshift-connector.html)
- [_Salesforce Developers_: Databricks](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-databricks-connector.html)
- [_Salesforce Developers_: Google BigQuery](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-bigquery-connector.html)
- [_Salesforce Developers_: Snowflake](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-snowflake-connector.html)
- [_Salesforce Developers_: Apache Iceberg](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-apacheiceberg-connector.html)
- [_Salesforce Developers_: IBM watsonx.data](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-watsonx-connector.html)