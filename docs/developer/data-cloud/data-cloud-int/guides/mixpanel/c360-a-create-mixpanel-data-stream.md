---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 62fa1ba670c6148703195f8100af1a4c5cfd83680dc1601ba405b8c62f5c66bc
title: Create a Mixpanel Data Stream (Beta)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-int/guides/mixpanel/c360-a-create-mixpanel-data-stream.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-create-mixpanel-data-stream.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8b521768362b8d071b6a146a51f311434988249e56d3839db3abe8aba3aefe9d
products:
  - Data 360
---
# Create a Mixpanel Data Stream (Beta)

Create a data stream for your Mixpanel data source. The data stream creates a data lake object (DLO) in Data 360 that you can map to the Customer 360 Data Model.

This connector supports batch ingestion.

**note:** This feature is a Beta Service. A customer may opt to try a Beta Service in its sole discretion. Any use of the Beta Service is subject to the applicable Beta Services Terms provided at [Agreements and Terms.](https://www.salesforce.com/company/legal/agreements/) If you have questions or feedback about this Beta Service, contact the Data 360 Connector team at [datacloud-connectors-beta@salesforce.com.](mailto:datacloud-connectors-beta@salesforce.com)

Before you begin, make sure that the required Mixpanel connection is set up.

| User Permissions Needed  |                                     |
| ------------------------ | ----------------------------------- |
| To create a data stream: | Data Cloud Architect permission set |

1. In Data Cloud, on the Data Streams tab, click **New**.

   You can also use App Launcher to find and select **Data Streams**.

2. Under Other Sources, select the Mixpanel connection source, and click **Next**.

3. Select from the available Mixpanel connections.

4. Select the object that you want to import, and click **Next**.

5. Enter the required parameters for the object that you selected. The connection Project ID is automatically provided for objects that use the `project_id` parameter.

6. Under Object Details, for [category](https://help.salesforce.com/s/articleView?id=data.c360_a_category.htm&type=5), identify the type of data in the data stream.

7. For [primary key](https://help.salesforce.com/s/articleView?id=data.c360_a_primary_key.htm&type=5), select a unique field to identify a source record.

   If a [composite key](https://help.salesforce.com/s/articleView?id=data.c360_a_composite_key.htm&type=5) is required or a key doesn’t exist, you can create one using a formula field. See [Create a Formula Field](https://help.salesforce.com/s/articleView?id=data.c360_a_formula_expression_library.htm&type=5) or [Use Case 2: Create a Primary Key](https://help.salesforce.com/s/articleView?id=data.c360_a_use_case_2.htm&language=en_US&type=5).

8. (Optional) Select a record modified field.

9. (Optional) To identify the data lineage of a record’s business unit, add the [organization unit identifier](https://help.salesforce.com/s/articleView?id=data.c360_a_organization_unit_identifier.htm&type=5).

10. Click **Next**.

11. For Data Space, if the default data space isn’t selected, assign the data stream to the appropriate data space.

12. Click **Deploy**.

When the Last Run Status displays success, you can see how many records were processed and the total number of records that were loaded.

You can now map the created DLO to the data model to use the data in segments, calculated insights, and other use cases.

## See Also

- [Salesforce Help: Data Stream Settings and Refresh Modes](https://help.salesforce.com/s/articleView?language=en_US&id=data.c360_a_data_stream_edit_settings.htm&type=5)
