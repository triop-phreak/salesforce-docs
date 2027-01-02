---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 73ce40b73a1c6237425517c60b7c7b7c4a7b0b5445ea729f1a29304c888fff91
title: Create an Adobe Marketo Engage Data Stream
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-int/guides/adobemarketoengage/c360-a-create-adobemarketoengage-data-stream.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-create-adobemarketoengage-data-stream.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 17f2ea9378436e522885e9320a0669d0941dc76dff5063722b5529009e921a45
products:
  - Data 360
---
# Create an Adobe Marketo Engage Data Stream

Create a data stream to start the flow of data from Adobe Marketo Engage into Data 360.

| User Permissions Needed |                      |
| ----------------------- | -------------------- |
| To create a connection: | Data Cloud Architect |

- Review [IP addresses](https://help.salesforce.com/s/articleView?id=data.c360_a_data_cloud_ip_address_allowlist.htm&type=5) to make sure that the Adobe Marketo Engage connection has the necessary access.

1.  In Data Cloud, on the **Data Streams**tab, click **New**.

    You can also use App Launcher to find and select **Data Streams**.

2.  Under Other Sources, select the Adobe Marketo Engage connection source, and click **Next**.

3.  Select from the available Adobe Marketo Engage connections.

4.  Select the object that you want to import, and click **Next**.

    You can select one new object on the Available Objects tab.

5.  Under Object Details, for Category, identify the type of data in the data stream.

6.  For Primary Key, select a unique field to identify a record.

7.  Click Save.

8.  Select the defined primary key.

9.  (Optional) Select a [record modified field](https://help.salesforce.com/s/articleView?id=data.c360_a_record_modified_field.htm&type=5).

10. (Optional) For [Organization Unit Identifier,](https://help.salesforce.com/s/articleView?id=data.c360_a_organization_unit_identifier.htm&type=5) select a business unit to use in a record’s data lineage.

11. Click **Next**.

12. For Data Space, if the default data space isn’t selected, assign the data stream to the appropriate data space.

13. (Optional) For a Full Refresh, enter the data stream details, and all existing data is deleted and replaced with the newly imported dataset.

14. Click **Deploy**.

When the Last Run Status displays success, you can see how many records were processed and the total number of records that were loaded.

## See Also

- [Salesforce Help: Data Stream Settings and Refresh Modes](https://help.salesforce.com/s/articleView?id=data.c360_a_data_stream_edit_settings.htm&type=5)
