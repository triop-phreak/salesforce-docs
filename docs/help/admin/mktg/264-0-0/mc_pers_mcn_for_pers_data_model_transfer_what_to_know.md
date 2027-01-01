---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0af1850d39ab905c285dfa5fd213a8e322a7f115e502ea116a551da2cf73ab1c
title: What to Know About Transferring the Data Model
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_pers_mcn_for_pers_data_model_transfer_what_to_know.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_pers_mcn_for_pers_data_model_transfer_what_to_know.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: eb5c6b35b22f68421b77714feb569d26d458cbbf1655a3db53d4b1b438f11757
description: The Marketing Cloud Personalization metadata download tool extracts information from your data model and adds all necessary components as Data 360 metadata to a .zip file. The tool also builds and includes data kits for deploying the metadata to Data 360. The data model transfers the data using two data stream bundles–one for a web bundle data streams and another for profile bundle data streams.
products:
  - Marketing
  - Salesforce Personalization
release: "264"
---
# What to Know About Transferring the Data Model

The Marketing Cloud Personalization metadata download tool extracts information from your data model and adds all necessary components as Data 360 metadata to a .zip file. The tool also builds and includes data kits for deploying the metadata to Data 360. The data model transfers the data using two data stream bundles–one for a web bundle data streams and another for profile bundle data streams.

- **[Metadata Transfer Data Kits and Contents](https://help.salesforce.com/s/articleView?id=mktg.mc_pers_mcn_for_pers_data_model_transfer_data_kits.htm&release=264.0.0&type=5)**  
    The .zip file created by the metadata transfer tool contains two data kits–a profile & engagement data kit and a catalog data kit.
- **[Web Data Stream Bundle Details](https://help.salesforce.com/s/articleView?id=mktg.mc_pers_mcn_for_pers_data_model_transfer_web_data_stream_bundle.htm&release=264.0.0&type=5)**  
    The web data streams bundle contains all mapped web data streams, along with your web schema definition.
- **[Profile Data Stream Bundle Details](https://help.salesforce.com/s/articleView?id=mktg.mc_pers_mcn_for_pers_data_model_transfer_profile_data_stream_bundle.htm&release=264.0.0&type=5)**  
    The profile bundle data streams contain all necessary metadata to recreate profile objects and catalog objects, and all required Amazon S3 connector streams for catalog objects and user attributes.

#### See Also

- [Transferring Marketing Cloud Personalization Metadata Using the Legacy Export Tools](https://help.salesforce.com/s/articleView?id=mktg.mc_pers_mcn_for_pers_metadata_transfer.htm&release=264.0.0&type=5 "Transfer Marketing Cloud Personalization data model to Data 360 with the assistance of the data model download tool. This purpose-built tool generates a .zip file of your Marketing Cloud Personalization catalog model as Data 360 metadata. You can then use this file to transfer metadata to Data 360 using data kit deployment.")
- [Transferring Marketing Cloud Personalization Catalog Data Using the Legacy Export Tools](https://help.salesforce.com/s/articleView?id=mktg.mc_pers_mcn_for_pers_catalog_data_transfer.htm&release=264.0.0&type=5 "To assist with transferring catalog item data to Data 360, we have added a tool to extract your catalog data from Marketing Cloud Personalization.")
- [Download the Marketing Cloud Personalization Data Model and Data 360 Data Kit](https://help.salesforce.com/s/articleView?id=mktg.mc_pers_mcn_for_pers_download_data.htm&release=264.0.0&type=5 "Use the Marketing Cloud Personalization data model download tool to generate a .zip file containing the Marketing Cloud Personalization data model as Data 360 metadata. This tool also generates a data kit with Data 360 objects and setup infrastructure.")
- [Upload the Marketing Cloud Personalization Data Model to Data 360](https://help.salesforce.com/s/articleView?id=mktg.mc_pers_mcn_for_pers_upload_data.htm&release=264.0.0&type=5 "After downloading the metadata zip file, you can use the Salesforce CLI to upload the file to Data 360.")
- [Deploy the Data Model Data Kit to Data 360](https://help.salesforce.com/s/articleView?id=mktg.mc_pers_mcn_for_pers_deploy_data_kit.htm&release=264.0.0&type=5 "After uploading the data model zip file, you can deploy the contained data kit to Data 360.")
- [Get Started with Marketing Cloud Next for Personalization](https://help.salesforce.com/s/articleView?id=mktg.mc_pers_salesforce_pers_learning_map.htm&release=264.0.0&type=5 "Use your Marketing Cloud Personalization data in Data 360 to create and deploy personalized content using Salesforce Personalization.")