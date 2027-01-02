---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 14fe9055b8988a35c6035057b701fc521f3f114695e4b179aa456e666c5f9578
title: Create an Oracle Service Cloud Data Stream (Beta)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-int/guides/oracleservicecloud/c360-a-create-oracleservicecloud-data-stream.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-create-oracleservicecloud-data-stream.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 21dbac528e390bd4d733886e96a4dab9957c30a3054de06d204ecfa6a13061c5
products:
  - Data 360
---
# Create an Oracle Service Cloud Data Stream (Beta)

Create a data stream to start the flow of data from your Oracle Service Cloud data source to Data 360.

- Review [IP addresses](https://help.salesforce.com/s/articleView?id=data.c360_a_data_cloud_ip_address_allowlist.htm&type=5) to make sure that the Oracle Service Cloud connection has the necessary access.

1.  In Data Cloud, on the Data Streams tab, click **New**.

    You can also use App Launcher to access data streams.

2.  Under Other Sources, select the Oracle Service Cloud connection, and click **Next**.

3.  Select an available Oracle Service Cloud connection.

4.  Select the object that you want to import, and click **Next**.

    You can select one new object on the Available Objects tab.

5.  Under Object Details, for Category, identify the type of data in the data stream.

6.  For Primary Key, select a unique field to identify a record. If the dropdown doesn’t show a primary key, create one using a formula field.

    1.  To create a formula field, click **New Formula Field**.

    2.  For Field Label, enter the data stream field’s display name.

    3.  For Field API Name, enter the data stream field’s programmatic reference.

    4.  For Formula Return Type, select **Text**.

    5.  In the Transformation Formula text box, enter a UUID() formula.

    6.  To validate the formula, click **Text**.

    7.  Click **Save**.

    8.  For Primary Key, select the UUID that you created.

7.  (Optional) Select a record modified field as a reference point.

    If data is received out of order, the record modified field determines whether to update the record. The record with the most up-to-date timestamp is loaded.

8.  (Optional) For Organization Unit Identifier, select a business unit to use in a record’s data lineage.

9.  Click **Next**.

10. For Data Space, if the default data space isn’t selected, assign the data stream to the appropriate data space.

11. Click **Deploy**.

When the Last Run Status displays success, you can see how many records were processed and the total number of records that were loaded.

## See Also

- [Salesforce Help: Data Stream Settings and Refresh Modes](https://help.salesforce.com/s/articleView?id=data.c360_a_data_stream_edit_settings.htm&type=5)
