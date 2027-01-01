---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 07e63f8fbe92dc11b8ad77ddb83fcc5da9df4001d68b9cb9c1f72793341e4c0d
title: Download the Marketing Cloud Personalization Data Model and Data 360 Data Kit
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_pers_mcn_for_pers_download_data.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_pers_mcn_for_pers_download_data.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 771cb290bcabd98600f99f29ca4b59fa3dd8c4a98504a510de8b962b0c21aa1a
description: Use the Marketing Cloud Personalization data model download tool to generate a .zip file containing the Marketing Cloud Personalization data model as Data 360 metadata. This tool also generates a data kit with Data 360 objects and setup infrastructure.
products:
  - Marketing
  - Salesforce Personalization
release: "264"
---
# Download the Marketing Cloud Personalization Data Model and Data 360 Data Kit

Use the Marketing Cloud Personalization data model download tool to generate a .zip file containing the Marketing Cloud Personalization data model as Data 360 metadata. This tool also generates a data kit with Data 360 objects and setup infrastructure.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_personalization-264-0-0-production-enus/b5be9b50-299e-41ec-8b38-c777c2161c32/images/icon_important.png)

Important Before downloading your data model, make sure to configure an Amazon S3 connector in Data 360. See [Amazon S3 Connector](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-awss3-connector.html) in the Data 360 Integration Guide for details.

You can deploy the data kit to Data 360 to set up DMOs for standard and custom catalog object types, including attribute mappings, and enable configuration of required data streams to Data 360.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_personalization-264-0-0-production-enus/b5be9b50-299e-41ec-8b38-c777c2161c32/images/icon_important.png)

Important The Marketing Cloud Personalization data transfer tools are intended for limited use at the beginning of the sales process or during implementation.

To download the Marketing Cloud Personalization data model:

1. From Marketing Cloud Personalization main navigation, select **Settings** | **Marketing Cloud Next**.
    
    The Marketing Cloud Next for Personalization Data Export page opens.
2. In the Data Model Download Tool section, click **Download Data Model**.
    
    The system creates and downloads a `.zip` file containing the Marketing Cloud Personalization data model and a Data 360 data kit. Unless the browser is configured to request a download location, the file downloads to the location defined in your browser settings.

#### See Also

- [What to Know About Transferring the Data Model](https://help.salesforce.com/s/articleView?id=mktg.mc_pers_mcn_for_pers_data_model_transfer_what_to_know.htm&release=264.0.0&type=5 "The Marketing Cloud Personalization metadata download tool extracts information from your data model and adds all necessary components as Data 360 metadata to a .zip file. The tool also builds and includes data kits for deploying the metadata to Data 360. The data model transfers the data using two data stream bundles–one for a web bundle data streams and another for profile bundle data streams.")
- [Upload the Marketing Cloud Personalization Data Model to Data 360](https://help.salesforce.com/s/articleView?id=mktg.mc_pers_mcn_for_pers_upload_data.htm&release=264.0.0&type=5 "After downloading the metadata zip file, you can use the Salesforce CLI to upload the file to Data 360.")
- [Deploy the Data Model Data Kit to Data 360](https://help.salesforce.com/s/articleView?id=mktg.mc_pers_mcn_for_pers_deploy_data_kit.htm&release=264.0.0&type=5 "After uploading the data model zip file, you can deploy the contained data kit to Data 360.")
- [Get Started with Marketing Cloud Next for Personalization](https://help.salesforce.com/s/articleView?id=mktg.mc_pers_salesforce_pers_learning_map.htm&release=264.0.0&type=5 "Use your Marketing Cloud Personalization data in Data 360 to create and deploy personalized content using Salesforce Personalization.")