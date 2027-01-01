---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 44088d758208c1a86b4e64bbdbcd3b7da722e076e434e919da6b0aafd0091d83
title: Create Data Streams
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/fs_pas_next_data_streams.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.fs_pas_next_data_streams.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 55d5676bbf234b06425b6a6483698162b4d136f90929c6cb1ba4889c919b0ddd
description: The Service data kit includes the Service data bundle and provides the necessary data streams and data mappings for Proactive Asset Service.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Create Data Streams

The Service data kit includes the Service data bundle and provides the necessary data streams and data mappings for Proactive Asset Service.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-connected_assets-264-0-0-production-enus/cce7f858-3c95-414b-b30a-1a2b1cce011f/images/icon_important.png)

Important

The Data Cloud Salesforce Connector permission requires Read and View access to the objects and fields in the Field Service Related and Field Service Core bundle to create the data streams successfully.

For each bundle object, go to **Setup** > **Permission Set** > **Data Cloud Salesforce Connector** > **Object Settings**. Select each entity listed in the Field Service bundles and enable Read and View All permissions for the object and Read Access for each field.

A bundle is displayed to create a data stream if at least the hero entity has the Read and View permission. The hero entities for the Field Service Core and the Field Service Related bundles are Asset and Product, respectively.

To set up Service data in Data Cloud:

1. From the App Launcher, find and open Data Cloud.
2. In Data Cloud, go to the Data Streams tab and click **New**.
3. Select the Salesforce connected data source and click **Next**.
4. Select your connected Salesforce org.
    
    If you have only one Salesforce org connected to Data Cloud, it’s selected by default.
5. Select **Data Bundles**, then select the Service data bundle, and click **Next**.
6. Select the default data space and click **Next**.
    
    The installed objects and fields are displayed. Don’t remove the data objects, fields, or mappings because Proactive Asset Service relies on the standard installation to populate the dashboards correctly.
    
    To deploy the Field Service Related or the Field Service Core bundles, check the Asset TotalUsage\* and Product ExpectedLife\* fields previously populated. If the data stream was created without the custom fields, click the data stream, click **Add** Source Fields, check the fields, and save and close.
7. Click **Deploy**.
    
    The Data Streams tab displays the progress. When the data streams show an Active status, you’re ready to continue. Repeat steps 1 through 7 for the Field Service Related and Field Service Core data bundles.