---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4660eca36872b88b22dfff076c845c18af8ced2c05b655df6954e4dbe677194e
title: Create a Google BigQuery Data Stream
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-int/guides/bigquery/c360-a-create-bigquery-data-stream.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-create-bigquery-data-stream.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3d7d6620d213e83a62bf8e977a56325bbf66f689474049433e23452177014b4e
products:
  - Data 360
---
# Create a Google BigQuery Data Stream

Start the flow of data by creating a data stream for your Google BigQuery data source. The data stream creates a data lake object (DLO) in Data 360 that you can map to the Customer 360 Data Model to use across Data 360.

This connector supports the zero copy connection method.

| User Permissions Needed |                                     |
| ----------------------- | ----------------------------------- |
| To create a connection: | Data Cloud Architect permission set |

Before you begin:

- Make sure that the required Google BigQuery connection is set up.

1.  In Data Cloud, on the Data Streams tab, click **New**.

    You can also use App Launcher to find and select **Data Streams**.

2.  Under Other Sources, select the Google BigQuery connection source, and click **Next**.

3.  Select from the available Google BigQuery connections.

## Zero Copy

1.  Select the objects you want to connect.

2.  Confirm the Source details, then click **Next**.

3.  For each object, complete the required fields.

    - Add a label and API name for the Data Lake Object.

    - Select a category from profile, engagement, or other.

    - Select a primary key.

    - (Optional) Select an Organization Unit Identifier from the dropdown.

    - (Optional) Select the Supported Fields to connect.

4.  Click **Next**.

5.  Select a data space from the dropdown.

6.  Enable or disable acceleration. Acceleration uses caching to improve performance by storing data in a temporarily storing it in a data lake object.

    - To disable, uncheck the box.

    - To enable, add a frequency from the dropdown and enter a time as needed. Optionally select whether to refresh the initial file immediately.

7.  Click **Deploy**.

You can confirm your data stream was successful by reviewing the Last Run Status on the Data Stream record page. When the Last Run Status displays success, you can see how many records were processed and the total number of records that were loaded.

You can now map the created DLO to the data model to use the data in segments, calculated insights, and other use cases.

## See Also

- [Salesforce Help: Zero Copy Data Federation](https://help.salesforce.com/s/articleView?id=data.c360_a_byol_data_federation.htm&type=5)
- [Salesforce Help: Billing Considerations for Data Federation](https://help.salesforce.com/s/articleView?id=data.c360_a_billing_considerations_for_data_federation.htm&type=5)
- [Salesforce Help: Caching in Data Federation](https://help.salesforce.com/s/articleView?id=data.c360_a_accelerated_data_lake_objects.htm&type=5)
- [Salesforce Help: Data Stream Settings and Refresh Modes](https://help.salesforce.com/s/articleView?id=data.c360_a_data_stream_edit_settings.htm&type=5)
