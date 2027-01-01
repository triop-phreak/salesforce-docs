---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c05422e04b72cd2532ae2dae7cfe7896bc261ec4e43beb1f38ab734006f9fa3c
title: Transferring Marketing Cloud Personalization Metadata Using the Legacy Export Tools
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_pers_mcn_for_pers_metadata_transfer.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_pers_mcn_for_pers_metadata_transfer.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 69089007aed8aa6c846fb03ea5570ca7a2c4be8960d716dd14e0dab9306a80f7
description: Transfer Marketing Cloud Personalization data model to Data 360 with the assistance of the data model download tool. This purpose-built tool generates a .zip file of your Marketing Cloud Personalization catalog model as Data 360 metadata. You can then use this file to transfer metadata to Data 360 using data kit deployment.
products:
  - Marketing
  - Salesforce Personalization
release: "264"
---
# Transferring Marketing Cloud Personalization Metadata Using the Legacy Export Tools

Transfer Marketing Cloud Personalization data model to Data 360 with the assistance of the data model download tool. This purpose-built tool generates a .zip file of your Marketing Cloud Personalization catalog model as Data 360 metadata. You can then use this file to transfer metadata to Data 360 using data kit deployment.

- **[What to Know About Transferring the Data Model](https://help.salesforce.com/s/articleView?id=mktg.mc_pers_mcn_for_pers_data_model_transfer_what_to_know.htm&release=264.0.0&type=5)**  
    The Marketing Cloud Personalization metadata download tool extracts information from your data model and adds all necessary components as Data 360 metadata to a .zip file. The tool also builds and includes data kits for deploying the metadata to Data 360. The data model transfers the data using two data stream bundles–one for a web bundle data streams and another for profile bundle data streams.
- **[Download the Marketing Cloud Personalization Data Model and Data 360 Data Kit](https://help.salesforce.com/s/articleView?id=mktg.mc_pers_mcn_for_pers_download_data.htm&release=264.0.0&type=5)**  
    Use the Marketing Cloud Personalization data model download tool to generate a .zip file containing the Marketing Cloud Personalization data model as Data 360 metadata. This tool also generates a data kit with Data 360 objects and setup infrastructure.
- **[Upload the Marketing Cloud Personalization Data Model to Data 360](https://help.salesforce.com/s/articleView?id=mktg.mc_pers_mcn_for_pers_upload_data.htm&release=264.0.0&type=5)**  
    After downloading the metadata zip file, you can use the Salesforce CLI to upload the file to Data 360.
- **[Deploy the Data Model Data Kit to Data 360](https://help.salesforce.com/s/articleView?id=mktg.mc_pers_mcn_for_pers_deploy_data_kit.htm&release=264.0.0&type=5)**  
    After uploading the data model zip file, you can deploy the contained data kit to Data 360.