---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 80f8bfecc1af71d930631a2dec88ce7c5bab59593b0dec3880eec9df70b16deb
title: What to Know About Exporting Your Catalog Data
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_pers_mcn_for_pers_catalog_data_exporting_what_to_know.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_pers_mcn_for_pers_catalog_data_exporting_what_to_know.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ab6f0fabb0a3b0c966980e1475a5ee2d66de5cf90d57df0839e9c1b1f0a2856d
description: The catalog data export tool enables you to export your entire Marketing Cloud Personalization catalog to a CSV file for use in Data 360 sandboxes. Make sure to review this information to understand what is exported, and where it goes.
products:
  - Marketing
  - Salesforce Personalization
release: "264"
---
# What to Know About Exporting Your Catalog Data

The catalog data export tool enables you to export your entire Marketing Cloud Personalization catalog to a CSV file for use in Data 360 sandboxes. Make sure to review this information to understand what is exported, and where it goes.

When using the data export tool, keep these considerations in mind:

- The CSV files produced by the catalog export tool are intended for use in only sandbox data spaces.
- All catalog objects for all enabled catalog object types are exported, except for any archived items.
- All associated object fields are exported.
- All custom attributes and relationships are exported.
- The complete CSV file is exported to your customer bucket on the Marketing Cloud Personalization SFTP file server. You can’t modify this destination.
- After exporting your catalog to the SFTP file server, you can upload it to Data 360.
- Never use Marketing Cloud Personalization as a source of catalog data on an ongoing basis.

The catalog data export tool enables Marketing Cloud Personalization customers to:

- Quickly try Salesforce Personalization use cases in Data 360 sandboxes using their own business data.
- Avoid the time-consuming process of setting up a complete integration early in Sales or Implementation stages.
- Better understand file formatting requirements in Data 360.

#### See Also

- [Transferring Marketing Cloud Personalization Catalog Data Using the Legacy Export Tools](https://help.salesforce.com/s/articleView?id=mktg.mc_pers_mcn_for_pers_catalog_data_transfer.htm&release=264.0.0&type=5 "To assist with transferring catalog item data to Data 360, we have added a tool to extract your catalog data from Marketing Cloud Personalization.")
- [Transferring Marketing Cloud Personalization Metadata Using the Legacy Export Tools](https://help.salesforce.com/s/articleView?id=mktg.mc_pers_mcn_for_pers_metadata_transfer.htm&release=264.0.0&type=5 "Transfer Marketing Cloud Personalization data model to Data 360 with the assistance of the data model download tool. This purpose-built tool generates a .zip file of your Marketing Cloud Personalization catalog model as Data 360 metadata. You can then use this file to transfer metadata to Data 360 using data kit deployment.")
- [Export the Marketing Cloud Personalization Catalog](https://help.salesforce.com/s/articleView?id=mktg.mc_pers_mcn_for_pers_export_data.htm&release=264.0.0&type=5 "Use the catalog data export tool to create CSV files containing your Marketing Cloud Personalization catalog data. This data includes the product, article, blog, or similar data objects along with all associated fields.")
- [Upload the Marketing Cloud Personalization Catalog to Data 360](https://help.salesforce.com/s/articleView?id=mktg.mc_pers_mcn_for_pers_upload_catalog_data.htm&release=264.0.0&type=5 "After exporting the Marketing Cloud Personalization catalog item data to your SFTP file server, you can upload it to Data 360.")