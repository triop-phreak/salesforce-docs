---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f449a66d2bf83412f5b6056a0316265dac1877d6ca85287df655d2486ab3481f
title: Create a Salesforce B2C Commerce Intelligence Data Stream
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-int/guides/b2ce/c360-a-create-b2ce-data-stream.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-create-b2ce-data-stream.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 48bc9ae9bcd8f464bff7eaf1ee3f611abb72f6371eedb8cba8cc039b2583de0a
products:
  - Data 360
---
# Create a Salesforce B2C Commerce Intelligence Data Stream

Start the flow of data by creating a data stream for your Salesforce B2C Commerce Intelligence data source. The data stream creates a data lake object (DLO) in Data 360. To use data across Data 360, map the DLO to the Customer 360 data model.

This connector supports both batch ingest and zero copy connection methods.

| User Permissions Needed |                                     |
| ----------------------- | ----------------------------------- |
| To create a connection: | Data Cloud Architect permission set |

Before you begin:

- Set up the required [Salesforce B2C Commerce Intelligence connection](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-create-b2ce-data-stream.html).

1.  In Data Cloud, on the Data Streams tab, click **New**.

    You can also use App Launcher to find and select **Data Streams**.

2.  Under Other Sources, select the Salesforce B2C Commerce Intelligence connection source, and click **Next**.

3.  Select from the available Salesforce B2C Commerce Intelligence connections.

4.  Select the connection method (1): batch or zero copy (2).

![Select a connection method for creating a new data stream](https://developer.salesforce.com/media/ConnectionMethod_17Sep2025.png)

## Batch

If you select batch, follow these steps.

1.  Select the object that you want to import, and click **Next**.

    You can select one new object on the Available Objects tab.

2.  Under Object Details, for [category](https://help.salesforce.com/s/articleView?id=data.c360_a_category.htm&type=5), identify the type of data in the data stream.

    If you select **Engagement**, you must specify a value for **Event Time Field**, which describes when the engagement occurred.

3.  For [primary key](https://help.salesforce.com/s/articleView?id=data.c360_a_primary_key.htm&type=5), select a unique field to identify a source record. For information about fields, see [B2C Commerce Data Lakehouse Schema Reference](https://developer.salesforce.com/docs/commerce/b2c-commerce/guide/jdbc_lakehouse_schema.html).

    If a [composite key](https://help.salesforce.com/s/articleView?id=data.c360_a_composite_key.htm&type=5) is required or a key doesn't exist, you can create one using a formula field. See [Create a Formula Field](https://help.salesforce.com/s/articleView?id=data.c360_a_formula_expression_library.htm&type=5) or [Use Case 2: Create a Primary Key](https://help.salesforce.com/s/articleView?id=data.c360_a_use_case_2.htm&language=en_US&type=5).

4.  (Optional) Select a record modified field.

    If data is received out of order, the record modified field provides a reference point to determine whether to update the record. The record with the most up-to-date timestamp is loaded.

5.  (Optional) To identify the data lineage of a record's business unit, add the [organization unit identifier](https://help.salesforce.com/s/articleView?id=data.c360_a_organization_unit_identifier.htm&type=5).

6.  Click **Next**.

7.  For Data Space, if the default data space isn't selected, assign the data stream to the appropriate data space.

8.  Select the refresh mode.

    | FIELD            | DESCRIPTION                                                                                                                                                                                                                                                                                         |
    | ---------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
    | **Full Refresh** | All existing data is deleted and replaced daily with the current data. Enter the data stream details.                                                                                                                                                                                               |
    | **Incremental**  | Only new data is added to the dataset. Your table must have a primary key and a datetime column to determine the date and time a row was last modified. For Record Modified Date-time, select the field to tag records that have changed. Optionally, identify the column to flag for soft deletes. |

9.  Under **Schedule**, select a **Frequency**.

10. Click **Deploy**.

## Zero Copy

If you select zero copy, follow these steps.

1.  Select the objects you want to connect.

2.  Confirm the Source details, then click **Next**.

3.  For each object, complete the required fields.

    - Add a label and API name for the data lake object.

    - Select a category from profile, engagement, or other.

    - Select a primary key.

    - (Optional) Select an Organization Unit Identifier from the dropdown.

    - (Optional) Select the Supported Fields to connect.

4.  Click **Next**.

5.  Select a data space from the dropdown.

6.  Enable or disable acceleration. Acceleration uses caching to improve performance by temporarily storing data in a data lake object.

    - To disable, uncheck the box.

    - To enable, add a frequency from the dropdown and enter a time as needed. Optionally, select whether to refresh the initial file immediately.

7.  Click **Deploy**.

For both connection methods, you can confirm your data stream was successful by reviewing the Last Run Status on the Data Stream record page. When the Last Run Status displays success, you can see how many records were processed and the total number of records that were loaded.

You can now map the created DLO to the data model to use the data in segments, calculated insights, and other use cases.

## See Also

- [Salesforce Help: Zero Copy Data Federation](https://help.salesforce.com/s/articleView?id=data.c360_a_byol_data_federation.htm&type=5)
- [Salesforce Help: Billing Considerations for Data Federation](https://help.salesforce.com/s/articleView?id=data.c360_a_billing_considerations_for_data_federation.htm&type=5)
- [Salesforce Help: Caching in Data Federation](https://help.salesforce.com/s/articleView?id=data.c360_a_accelerated_data_lake_objects.htm&type=5)
- [Salesforce Help: Data Stream Settings and Refresh Modes](https://help.salesforce.com/s/articleView?id=data.c360_a_data_stream_edit_settings.htm&type=5)
