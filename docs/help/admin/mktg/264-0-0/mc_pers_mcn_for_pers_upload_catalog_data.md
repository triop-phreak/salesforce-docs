---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 851be53684aff0eefe04ed9d1e24372e92cb0c829563b24bf57ce154cd24e986
title: Upload the Marketing Cloud Personalization Catalog to Data 360
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_pers_mcn_for_pers_upload_catalog_data.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_pers_mcn_for_pers_upload_catalog_data.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 23738430c5798977657a35016f50de5cb7ca42fe55cd251353b5da83d898d11a
description: After exporting the Marketing Cloud Personalization catalog item data to your SFTP file server, you can upload it to Data 360.
products:
  - Marketing
  - Salesforce Personalization
release: "264"
---
# Upload the Marketing Cloud Personalization Catalog to Data 360

After exporting the Marketing Cloud Personalization catalog item data to your SFTP file server, you can upload it to Data 360.

![Warning](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_personalization-264-0-0-production-enus/b5be9b50-299e-41ec-8b38-c777c2161c32/images/icon_warning.png)

Warning We strongly discourage uploading your Marketing Cloud Personalization catalog data to production data spaces in Data 360. The data is intended only for sandbox data spaces.

To upload the catalog to Data 360:

1. Locate and fetch the CSV files from your Marketing Cloud SFTP file server.
    
    For information about creating and SFTP account, see [Create an SFTP Account](https://help.salesforce.com/s/articleView?id=mktg.mc_pers_sftp_account_create.htm&language=en_US).
2. Upload the files using one of these methods:
    1. Use the Amazon S3 bucket configured as a connector to Data 360.
        
        See [Creating an Amazon S3 Connector to Ingest Marketing Cloud Personalization Data into Data 360](https://help.salesforce.com/s/articleView?id=mktg.mc_pers_mcn_for_pers_amazon_s3_creating.htm&language=en_US) for details.
    2. Create and use a file upload data stream to upload the data directly.
        
        See [Ingest Data by Uploading a File](https://help.salesforce.com/s/articleView?id=data.c360_a_upload_a_csv_file.htm&language=en_US) for details.

#### See Also

- [What to Know About Exporting Your Catalog Data](https://help.salesforce.com/s/articleView?id=mktg.mc_pers_mcn_for_pers_catalog_data_exporting_what_to_know.htm&release=264.0.0&type=5 "The catalog data export tool enables you to export your entire Marketing Cloud Personalization catalog to a CSV file for use in Data 360 sandboxes. Make sure to review this information to understand what is exported, and where it goes.")
- [Export the Marketing Cloud Personalization Catalog](https://help.salesforce.com/s/articleView?id=mktg.mc_pers_mcn_for_pers_export_data.htm&release=264.0.0&type=5 "Use the catalog data export tool to create CSV files containing your Marketing Cloud Personalization catalog data. This data includes the product, article, blog, or similar data objects along with all associated fields.")