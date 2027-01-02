---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b52a5ec134d382db705810744d323e51f6d34aa1663438867adb06f9a3617474
title: Create an Amazon S3 Data Stream
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-int/references/s3/c360-a-api-create-an-amazon-s3-data-stream-using-salesforce-cdp-apis.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-int/references/data-cloud-s3-ref/c360-a-api-create-an-amazon-s3-data-stream-using-salesforce-cdp-apis.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 109a5676665eef97fd45003f5b48d373692f46e8afb98b4a5365b97f9c026f29
products:
  - Data 360
---
# Create an Amazon S3 Data Stream

**note:** As of October 14, 2025, Data Cloud has been rebranded to Data 360. During this transition, you may see references to Data Cloud in our application and documentation. While the name is new, the functionality and content remains unchanged.

Create a data stream to programmatically stream data from an Amazon S3 data source. With the data stream you can ingest data into your Data 360 data lake.

Get familiar with [Using Metadata API](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm), and then complete these steps to create your data stream.

1.  Define metadata in your local client application.

    This diagram describes how each object relates to other objects.

    ![Corresponding diagram of information](https://developer.salesforce.com/docs/media/EntitiesLeveragedS3DataStream.png)

2.  Create a zip file with package.xml. For more information, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm?q=zip%20file).

3.  Use the [deploy()](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_deploy.htm) call to move your metadata package from your local file system to Data Cloud.

4.  Note the data stream definition ID so that you can use it in your POST request.

    After you create the POST request or include the credentials in the Data Connector S3 XML metadata, update the Amazon S3 credentials of the data stream in Data 360.

5.  Create a POST request for the User Interface API to create the data stream. When a new data stream is created, a data lake object gets created to store the data ingested from the data stream.

- [**Post Data from an Amazon S3 Data Source**](https://developer.salesforce.com/docs/atlas.en-us.c360a_api.meta/c360a_api/c360a_api_post_amazon_s3_data_stream.htm)

  Use the POST method to stream data from an Amazon S3 data source.

**See Also**

- [_Salesforce Help_: Create a Cloud Storage Data Stream](https://help.salesforce.com/s/articleView?id=c360_a_create_cloud_storage_data_stream.htm&type=5)
- [DataStreamDefinition](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_datastreamdefinition.htm)
- [DataSource](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_datasource.htm)
- [MktDataTranObject](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_mktdatatranobject.htm)
- [ExternalDataConnector](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_externaldataconnector.htm)
- [ObjectSourceTargetMap](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_objectsourcetargetmap.htm)
- [DataConnectorS3](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_dataconnectors3.htm)
- [Get Started with User Interface API](https://developer.salesforce.com/docs/atlas.en-us.uiapi.meta/uiapi/ui_api_get_started.htm)
