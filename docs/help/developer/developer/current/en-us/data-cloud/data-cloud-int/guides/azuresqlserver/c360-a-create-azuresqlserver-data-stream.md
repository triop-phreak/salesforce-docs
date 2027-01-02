---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ba738dbd3a8bec1e33a651c7f543d91c441d1d4eb59c8fb474495d4b4a9a3629
title: Create an Azure SQL Server Data Stream (Beta)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-int/guides/azuresqlserver/c360-a-create-azuresqlserver-data-stream.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-create-azuresqlserver-data-stream.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a9901b5d5c9a687b275343b713219d68ef193ba529ca34df4b5b65619396cd4d
products:
  - Data 360
---
# Create an Azure SQL Server Data Stream (Beta)

Start the flow of data by creating a data stream for your Azure SQL Server data source. The data stream creates a data lake object (DLO) in Data 360 that you can map to the Customer 360 Data Model to use across Data 360.

This connector supports batch ingestion. Batch ingestion is a beta feature.

**note:** This feature is a Beta Service. A customer may opt to try a Beta Service in its sole discretion. Any use of the Beta Service is subject to the applicable Beta Services Terms provided at [Agreements and Terms.](https://www.salesforce.com/company/legal/agreements/) If you have questions or feedback about this Beta Service, contact the Data 360 Connector team at [datacloud-connectors-beta@salesforce.com.](mailto:datacloud-connectors-beta@salesforce.com)

| User Permissions Needed |                                     |
| ----------------------- | ----------------------------------- |
| To create a connection: | Data Cloud Architect permission set |

Before you begin:

- Make sure that the required Azure SQL Server connection is set up.

1.  In Data Cloud, on the Data Streams tab, click **New**.

    You can also use App Launcher to find and select **Data Streams**.

2.  Under Other Sources, select the Azure SQL Server connection source, and click **Next**.

3.  Select from the available Azure SQL Server connections.

4.  Select the object that you want to import, and click **Next**.

    You can select one new object on the Available Objects tab.

5.  Under Object Details, for [category](https://help.salesforce.com/s/articleView?id=data.c360_a_category.htm&type=5), identify the type of data in the data stream.

6.  For [primary key](https://help.salesforce.com/s/articleView?id=data.c360_a_primary_key.htm&type=5), select a unique field to identify a source record.

    If a [composite key](https://help.salesforce.com/s/articleView?id=data.c360_a_composite_key.htm&type=5) is required or a key doesn't exist, you can create one using a formula field. See [Create a Formula Field](https://help.salesforce.com/s/articleView?id=data.c360_a_formula_expression_library.htm&type=5) or [Use Case 2: Create a Primary Key](https://help.salesforce.com/s/articleView?id=data.c360_a_use_case_2.htm&language=en_US&type=5).

    **note:** These Azure SQL Server column types aren't supported as primary keys.
    - `hierarchyid`
    - `geography`
    - `xml`

7.  (Optional) Select a record modified field.

    If data is received out of order, the record modified field provides a reference point to determine whether to update the record. The record with the most up-to-date timestamp is loaded.

8.  (Optional) To identify the data lineage of a record's business unit, add the [organization unit identifier](https://help.salesforce.com/s/articleView?id=data.c360_a_organization_unit_identifier.htm&type=5).

9.  Click **Next**.

10. For Data Space, if the default data space isn't selected, assign the data stream to the appropriate data space.

11. Click **Deploy**.

You can confirm your data stream was successful by reviewing the Last Run Status on the Data Stream record page. When the Last Run Status displays success, you can see how many records were processed and the total number of records that were loaded.

You can now map the created DLO to the data model to use the data in segments, calculated insights, and other use cases.

## See Also

- [Salesforce Help: Data Stream Settings and Refresh Modes](https://help.salesforce.com/s/articleView?id=data.c360_a_data_stream_edit_settings.htm&type=5)
