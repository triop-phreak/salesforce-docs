---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 90a5cb4d3a16bd003193db2d5d18471836468da18ec9eb1dba4b9902a7cab6d0
title: Import a Catalog
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_pb_catalog_import.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_pb_catalog_import.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c87f6c0625b9b988b8e6972739ba3bf450e4b2f5801450226b81e90b18282598
description: Import a catalog to use in Einstein Recommendations by uploading a delimited text file. The first row of data must contain the column headings, and there must be at least two additional rows of catalog data. We recommend that you update your catalog daily to reflect the changes on the site by the next business morning. For improved reliability, file size is limited to 2 MB when using the catalog import option.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# Import a Catalog

Import a catalog to use in Einstein Recommendations by uploading a delimited text file. The first row of data must contain the column headings, and there must be at least two additional rows of catalog data. We recommend that you update your catalog daily to reflect the changes on the site by the next business morning. For improved reliability, file size is limited to 2 MB when using the catalog import option.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_data_management_and_analytics-264-0-0-production-enus/7988f60d-cd94-4b42-8836-dc11773564b5/images/icon_note.png)

Note Merge data from disparate sources before importing into Marketing Cloud Engagement. The data services team can help with data preparation. Contact your account representative for details.

The two catalog import options are:

- **Daily Flat-File Upload**—The daily flat file upload is added to an FTP account or publicly accessible web URL and imported into Einstein Recommendations at the same time every day. You can upload a full list of all products and a daily delta file.
- **Streaming Update**—The Streaming Update option adds and updates products and content through another snippet of Server-Side JavaScript. All data must be available in the web layer sent in each call.

The data that is passed is the same no matter which method is chosen.

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_data_management_and_analytics-264-0-0-production-enus/7988f60d-cd94-4b42-8836-dc11773564b5/images/icon_tip.png)

Tip If you opt to use streaming updates and batch upload concurrently, both sources must contain the same data to avoid one overwriting the other.

Visit [Personalization Builder Catalog Field Definitions](https://help.salesforce.com/s/articleView?id=mktg.mc_pb_catalog_field_definition.htm&release=264.0.0&type=5 "Catalog fields store your catalog’s asset attributes for Einstein Recommendations. These attributes are both required and recommended catalog fields. You can also add custom attributes. Catalog field values can contain up to 1,024 single-byte characters or 512 double-byte characters.") for a list of required catalog fields.

Product Recommendation customers often have a product catalog already generated and decide to reuse or fashion the daily import on something existing. Since the catalog data includes products, attributes, rules, and multiple languages the flat file catalog is often the more appropriate choice. If a specific Product Code has numerous SkuID, the streaming update call includes data for each variation, which can be a rather large payload. You can use Streaming Updates with Product Recommendations when all the data is available.

Content Recommendation clients are less likely to have a pre-created content catalog and often choose Streaming Updates. The data layer of the website or CMS contains the content to add to the catalog and is easily added using JavaScript.

There’s no direct functionality to delete a product recommendation. The current way to delete a product is to change the product's Online Availability via Attributes within the Catalog before upload. Set **Online Availability** for the product to **N** within the Catalog. This action prevents the product from showing up in recommendations.

There are two ways to name the file to be uploaded daily. A static filename or a wildcard.

- Static Filename: The static filename is uploaded daily. We recommend that you replace it on the FTP before the upload kicks off. If there are no changes in the file or a new one isn’t uploaded, the catalog import is skipped. An example of a static filename is product\_catalog.csv.
- Wildcards in Filename: You can add a wildcard (\*) at the end of the filename that allows a new file name to be updated daily. Add the date for the file at the end of the file and replace it with an asterisk (\*) when adding to the upload UI.

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_data_management_and_analytics-264-0-0-production-enus/7988f60d-cd94-4b42-8836-dc11773564b5/images/icon_tip.png)

Tip We recommend that you use the naming format _static\_filename\_YYYY\_MM\_DD.xxx_. For example, product\_catalog\_2018\_01\_01.csv. The filename is added to the upload as product\_catalog\_\*. The filename is sorted in descending order, so we recommend adding the year first to ensure that it sorts correctly.

1. In Email Recommendations or Web Recommendations, hover over Admin and select **Implementation**.
2. Select your catalog sync method.
3. To use streaming updates, enter your website domain name and click **Register**. If you don’t want to use streaming updates, you can skip this step.
4. Choose a catalog type.
5. Select the format of your catalog.
6. Name your catalog.
7. Indicate whether it’s a partial catalog.
    
    ![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_data_management_and_analytics-264-0-0-production-enus/7988f60d-cd94-4b42-8836-dc11773564b5/images/icon_tip.png)
    
    Tip To upload multiple files, use an asterisk in place of part of a file name as a wildcard. For example, to import catalog\_file\_20130101.csv, catalog\_file\_20130102.csv, and catalog\_file\_20130103.csv, you can enter catalog\_file\_\*.csv. The system sorts the files in descending order and imports the top result. Use the YYYY\_MM\_DD date format when using dates in wildcards to ensure that imports include the latest file.
8. To receive status notifications for the import, enter an email address.
9. Click **Upload New File**.
10. To import more catalogs, repeat these steps.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_data_management_and_analytics-264-0-0-production-enus/7988f60d-cd94-4b42-8836-dc11773564b5/images/icon_note.png)
    
    Note You can only import one product, content, and banner catalog. When you do, previously imported catalogs of the same type are overwritten.

- **[Einstein Recommendations Catalog Import Statuses](https://help.salesforce.com/s/articleView?id=mktg.mc_pb_catalog_import_status.htm&release=264.0.0&type=5)**  
    Learn about statuses for a catalog import into Einstein Recommendations.