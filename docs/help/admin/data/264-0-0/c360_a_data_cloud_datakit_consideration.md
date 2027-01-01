---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e20280658e06467138841eea29a20d7604993b9dee9547a42a8ca1c3d1e59e7c
title: Considerations for Data Kits in Data 360
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_data_cloud_datakit_consideration.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_data_cloud_datakit_consideration.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d616a79dcea2983e54882603a73d8475c65aac7c179fbcc14d4f7ee28bafeadd
description: Review these considerations for data kit creation, publishing, and deployment to ensure successful implementation and avoid common issues.
products:
  - Data 360
release: "264"
---
# Considerations for Data Kits in Data 360

Review these considerations for data kit creation, publishing, and deployment to ensure successful implementation and avoid common issues.

- Create your standard data kit from Developer Edition orgs only.
- If a data kit deployment fails before it completes, don't retry the same data kit as is. Instead, create a new data kit starting from the point of failure so that you can redeploy only the remaining components.
- Data kits with a large number of components are more likely to fail during deployment. Where possible, create smaller, more focused data kits to reduce manual rework if a deployment fails.
- **Data Connector Framework (DCF) Data Streams:** The Data Connector Framework (DCF) controls how you set up and manage connectors in Data 360. When you deploy DCF-based data streams in a standard data kit, you can either use a packaged connector or select a preconfigured connector in the target org during deployment.
- **Non-DCF Data Streams**: When you deploy the non-DCF data stream, select a preconfigured connector in the target org. The connector details aren't included during the deployment process.
- **DevOps Data Kit:** When you deploy data streams using a DevOps data kit, Data 360 automatically adds the connector information to the target org.
- **Data Model Objects (DMOs):** When you deploy standard and custom Data Model Objects (DMOs) from a sandbox, the associated relationships and tags are automatically added during the deployment process. However, tags that are explicitly assigned to other DMO types, such as derived DMOs or curated DMOs, aren't included in the deployment.
- When you add a data model object to a standard data kit, custom data models are added as is. If you select a standard data model, only the custom mappings and custom fields added on top of the data model are packaged.
- **Zero Copy Data Stream**: For Zero Copy data streams using Google BigQuery, Snowflake, Databricks, or Redshift connections, make sure that the database, schema, and table names are consistent between your publisher and target orgs.
- **Data Lake Objects (DLOs)**: When you add DLOs to a data kit using the **Add** option under the Data Kits tab, only standalone DLOs are displayed on the page.
- **DLO-to-DMO Mapping:** To ensure the Output DLO-to-DMO mappings are carried over during deployment, the Output DLOs themselves must be explicitly added to the Data Kit configuration.
- **Unstructured Data Lake Objects (UDLOs)**: When you add a UDLO to a data kit, the mapped unstructured data model object (UDMO) is automatically included in the data kit.
- **Calculated Insights**: When you add an insight to a data kit, manually add the insight's dependencies. Dependencies can include child-calculated insights, data model objects, data lake object, and data graphs. Without the dependencies, the deployment of the insight can fail.
- **Activations**: When building a data kit, add, and save your activations in small batches. Attempting to save a large number of activations simultaneously can cause the operation to time out and fail.
- **Batch Data Transforms**: When you deploy a batch data transform in a data kit, the transform's schedule is included in the deployment. The schedule is active in the destination org after installation.