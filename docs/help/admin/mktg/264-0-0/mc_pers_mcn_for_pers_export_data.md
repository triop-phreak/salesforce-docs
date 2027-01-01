---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: be6d6c3c87dfecc98b852a22d03353e7deb49bba3a2820cc9bc190dfaffa0f90
title: Export the Marketing Cloud Personalization Catalog
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_pers_mcn_for_pers_export_data.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_pers_mcn_for_pers_export_data.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b4a93a08e194966b712aebebea6d338cd1da9979efe1604272918bd6cff728e9
description: Use the catalog data export tool to create CSV files containing your Marketing Cloud Personalization catalog data. This data includes the product, article, blog, or similar data objects along with all associated fields.
products:
  - Marketing
  - Salesforce Personalization
release: "264"
---
# Export the Marketing Cloud Personalization Catalog

Use the catalog data export tool to create CSV files containing your Marketing Cloud Personalization catalog data. This data includes the product, article, blog, or similar data objects along with all associated fields.

![Warning](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_personalization-264-0-0-production-enus/b5be9b50-299e-41ec-8b38-c777c2161c32/images/icon_warning.png)

Warning The Marketing Cloud Personalization data transfer tools are intended for limited use at the beginning of the sales process or during implementation. After determining initial use cases, we advise setting up an integration for populating your catalog in Data 360 on a ongoing basis. Never use Marketing Cloud Personalization as an ongoing source of catalog data.

Before exporting your catalog, make sure to:

- Create or have access to your SFTP account.
    
    See [Create an SFTP Account](https://help.salesforce.com/s/articleView?id=mktg.mc_pers_sftp_account_create.htm&language=en_US) for details.
- Configure an Amazon S3 connector in Data 360.
    
    See [Amazon S3 Connector](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-awss3-connector.html) in the Data 360 Integration Guide for details.
- Create an activation target in Data 360 to publish segments to file storage activation platforms like Amazon S3.
    
    See [Create a File Storage Activation Target](https://help.salesforce.com/s/articleView?id=data.c360_a_create_cloud_file_storage_activation_target.htm&language=en_US) for details.

To export an MC Personalization catalog:

1. From Marketing Cloud Personalization main navigation, select **Settings** | **Marketing Cloud Next**.
    
    The Marketing Cloud Next for Personalization Data Export page opens.
2. In the Catalog Data Export Tool section, click **Export Data to SFTP**.
    
    The system creates and downloads CSV files of the Marketing Cloud Personalization catalog to your customer bucket on the Marketing Cloud SFTP file server.

#### See Also

- [What to Know About Exporting Your Catalog Data](https://help.salesforce.com/s/articleView?id=mktg.mc_pers_mcn_for_pers_catalog_data_exporting_what_to_know.htm&release=264.0.0&type=5 "The catalog data export tool enables you to export your entire Marketing Cloud Personalization catalog to a CSV file for use in Data 360 sandboxes. Make sure to review this information to understand what is exported, and where it goes.")
- [Upload the Marketing Cloud Personalization Catalog to Data 360](https://help.salesforce.com/s/articleView?id=mktg.mc_pers_mcn_for_pers_upload_catalog_data.htm&release=264.0.0&type=5 "After exporting the Marketing Cloud Personalization catalog item data to your SFTP file server, you can upload it to Data 360.")