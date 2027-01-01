---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f7474b91b8b23e435b53a5358d7dc51db1d70340cad29044358c9d11663c6ba5
title: Deploy the Data Model Data Kit to Data 360
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_pers_mcn_for_pers_deploy_data_kit.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_pers_mcn_for_pers_deploy_data_kit.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 07cbc89d923869e0614bff17053c64548ab05437b6fe67d284fb27bec5973dcf
description: After uploading the data model zip file, you can deploy the contained data kit to Data 360.
products:
  - Marketing
  - Salesforce Personalization
release: "264"
---
# Deploy the Data Model Data Kit to Data 360

After uploading the data model zip file, you can deploy the contained data kit to Data 360.

To deploy the data kit:

1. Open the target org you uploaded the metadata .zip file to.
2. From the setup menu, click **Data Cloud Setup**.
3. In Quick Find, search for and select **Data Kits**.
4. In the Data Kits page, locate and open the data kit named **MCP Catalog Metadata Transfer Kit**.
5. Click **Data Kit Deploy**.

For more information, see [Deploy Data Kit Components in Data 360](https://help.salesforce.com/s/articleView?id=data.c360_deploy_data_kit_components.htm&language=en_US).

#### See Also

- [What to Know About Transferring the Data Model](https://help.salesforce.com/s/articleView?id=mktg.mc_pers_mcn_for_pers_data_model_transfer_what_to_know.htm&release=264.0.0&type=5 "The Marketing Cloud Personalization metadata download tool extracts information from your data model and adds all necessary components as Data 360 metadata to a .zip file. The tool also builds and includes data kits for deploying the metadata to Data 360. The data model transfers the data using two data stream bundles–one for a web bundle data streams and another for profile bundle data streams.")
- [Upload the Marketing Cloud Personalization Data Model to Data 360](https://help.salesforce.com/s/articleView?id=mktg.mc_pers_mcn_for_pers_upload_data.htm&release=264.0.0&type=5 "After downloading the metadata zip file, you can use the Salesforce CLI to upload the file to Data 360.")
- [Download the Marketing Cloud Personalization Data Model and Data 360 Data Kit](https://help.salesforce.com/s/articleView?id=mktg.mc_pers_mcn_for_pers_download_data.htm&release=264.0.0&type=5 "Use the Marketing Cloud Personalization data model download tool to generate a .zip file containing the Marketing Cloud Personalization data model as Data 360 metadata. This tool also generates a data kit with Data 360 objects and setup infrastructure.")
- [Get Started with Marketing Cloud Next for Personalization](https://help.salesforce.com/s/articleView?id=mktg.mc_pers_salesforce_pers_learning_map.htm&release=264.0.0&type=5 "Use your Marketing Cloud Personalization data in Data 360 to create and deploy personalized content using Salesforce Personalization.")