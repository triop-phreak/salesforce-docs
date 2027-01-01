---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 09aa15ecc4d19d410370b29639e3f21c3eba2575d21fdb72d618c26b5927ae7e
title: Creating an Amazon S3 Connector to Ingest Marketing Cloud Personalization Data into Data 360
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_pers_mcn_for_pers_amazon_s3_creating.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_pers_mcn_for_pers_amazon_s3_creating.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f355bd1b2f03b2d87cebb1639fb97c2c8e8679cb063895be395d7b6acddd18b7
description: To take advantage of what Salesforce Personalization has to offer, you need to transfer some Marketing Cloud Personalization metadata and catalog data into Data 360. You can do that with an Amazon S3 connector.
products:
  - Marketing
  - Salesforce Personalization
release: "264"
---
# Creating an Amazon S3 Connector to Ingest Marketing Cloud Personalization Data into Data 360

To take advantage of what Salesforce Personalization has to offer, you need to transfer some Marketing Cloud Personalization metadata and catalog data into Data 360. You can do that with an Amazon S3 connector.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_personalization-264-0-0-production-enus/b5be9b50-299e-41ec-8b38-c777c2161c32/images/icon_note.png)

Note If you use the guided transfer process, skip this topic. The guided transfer creates the Amazon S3 connection for your dataset from the S3 destination that you enter in Marketing Cloud Personalization. See [Connect Your Marketing Cloud Personalization Dataset to Your Salesforce Org](https://help.salesforce.com/s/articleView?id=mktg.mc_pers_mcn_for_pers_guided_transfer_connect.htm&release=264.0.0&type=5 "Connect your Marketing Cloud Personalization dataset to a Salesforce production or sandbox org by using the consumer key and consumer secret from your External Client App. You can also configure an optional Amazon S3 destination.").

In Marketing Cloud Personalization, catalog updates are performed using the Marketing Cloud Personalization ETL system or updates through the WebSDK. In Data 360, you can use a dedicated Amazon S3 connection to transfer catalog metadata and item data to Data 360.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_personalization-264-0-0-production-enus/b5be9b50-299e-41ec-8b38-c777c2161c32/images/icon_important.png)

Important If your catalog is already defined in Data 360, you don’t need to set up data ingestion using an S3 connector. You need only create a dedicated Amazon S3 connector if you haven’t ingested Marketing Cloud Personalization data into Data 360 and plan to use the convergence tools discussed here.

An Amazon S3 Storage Connector, enables you to retrieve data objects from an AWS S3 bucket. Data 360 reads from the S3 bucket and automatically retrieves future data sets from the directory according to a defined schedule. For unstructured data, records are imported through file notifications.

The data streams that are automatically created while uploading Marketing Cloud Personalization metadata are hard-coded to use a specifically-named connector. When configuring the S3 connector, make sure to use these settings.

 
| Option | Setting |
| --- | --- |
| Connector Name | P13N S3 Connection |
| API Name | P13NB\_S3\_Connection |

For information about how to configure an Amazon S3 connection, see [Set Up Amazon S3 Connection](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-set-up-awss3-connection) in the [Data 360 Integration Guide](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-data-cloud-integrations.html).

#### See Also

- [Transferring Marketing Cloud Personalization Metadata Using the Legacy Export Tools](https://help.salesforce.com/s/articleView?id=mktg.mc_pers_mcn_for_pers_metadata_transfer.htm&release=264.0.0&type=5 "Transfer Marketing Cloud Personalization data model to Data 360 with the assistance of the data model download tool. This purpose-built tool generates a .zip file of your Marketing Cloud Personalization catalog model as Data 360 metadata. You can then use this file to transfer metadata to Data 360 using data kit deployment.")
- [Transferring Marketing Cloud Personalization Catalog Data Using the Legacy Export Tools](https://help.salesforce.com/s/articleView?id=mktg.mc_pers_mcn_for_pers_catalog_data_transfer.htm&release=264.0.0&type=5 "To assist with transferring catalog item data to Data 360, we have added a tool to extract your catalog data from Marketing Cloud Personalization.")
- [_Developer Documentation:_ Amazon S3 Connector](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-awss3-connector.html)
- [_Developer Documentation:_ Create an Amazon S3 Data Stream](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-create-awss3-data-stream.html)
- [_Developer Documentation:_ IP Addresses Used by Data 360 Services](https://help.salesforce.com/s/articleView?id=data.c360_a_data_cloud_ip_address_allowlist.htm&language=en_US)