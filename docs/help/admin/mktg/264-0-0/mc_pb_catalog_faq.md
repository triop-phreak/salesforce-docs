---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9e7deb0c646cca908469e69d3db680c21aa2e8a41baf47ac936adbc52e6ed7ba
title: Catalog FAQ
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_pb_catalog_faq.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_pb_catalog_faq.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d01696f320fa54d87bef32682ac5745664e7baba5f14d8df58a86bbe9b80d758
description: Get the answers to frequently asked questions about the Einstein Recommendations catalog feature.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# Catalog FAQ

Get the answers to frequently asked questions about the Einstein Recommendations catalog feature.

- **[What Methods Are Available to Import a Catalog?](https://help.salesforce.com/s/articleView?id=mktg.mc_pb_catalog_faq1.htm&release=264.0.0&type=5)**  
    Your options are FTP, public URL for streaming, or manual upload.
- **[Which File Formats Can I Use with Catalogs?](https://help.salesforce.com/s/articleView?id=mktg.mc_pb_catalog_faq2.htm&release=264.0.0&type=5)**  
    The format must be UTF-8.
- **[Can I Send Multiple Values in a Single Field?](https://help.salesforce.com/s/articleView?id=mktg.mc_pb_catalog_faq3.htm&release=264.0.0&type=5)**  
    To include multiple values in a custom field, separate them with a tilde (~). Standard fields don’t support multiple values.
- **[Can I Use My Current Marketing Cloud Engagement Catalog in Einstein Recommendations?](https://help.salesforce.com/s/articleView?id=mktg.mc_pb_catalog_faq4.htm&release=264.0.0&type=5)**  
    Yes, you can use your catalog if it includes all the required fields. Export the catalog to your FTP account in UTF-8 format and then import it into Einstein Recommendations.
- **[Can I Use a URL as My ContentID?](https://help.salesforce.com/s/articleView?id=mktg.mc_pb_catalog_faq5.htm&release=264.0.0&type=5)**  
    You can use a URL as your ContentID if it’s fewer than 256 characters. However, using a URL as the Content ID isn’t recommended as a best practice.
- **[Can Einstein Recommendations Import Offline Data Feeds?](https://help.salesforce.com/s/articleView?id=mktg.mc_pb_catalog_faq6.htm&release=264.0.0&type=5)**  
    Yes. A one-time historical data feed of online or offline purchases can be imported, in catalog format, as part of a standard implementation. This option is great for building “people who bought….also bought” lists, one of our highest revenue generating algorithms.
- **[Can I Display Currency Denominations Other Than US Dollars?](https://help.salesforce.com/s/articleView?id=mktg.mc_pb_catalog_faq7.htm&release=264.0.0&type=5)**  
    Yes. Include the currency symbol in the Einstein Recommendations catalog and make it a text field outside of your standard pricing fields.
- **[How Many Decimal Places Must Pricing Fields Include?](https://help.salesforce.com/s/articleView?id=mktg.mc_pb_catalog_faq8.htm&release=264.0.0&type=5)**  
    Salesforce recommends including 2 decimal places.
- **[Where Is Catalog Data Stored?](https://help.salesforce.com/s/articleView?id=mktg.mc_pb_catalog_faq9.htm&release=264.0.0&type=5)**  
    Catalog data is stored in Einstein Recommendations and exposed in Marketing Cloud Engagement through these standard data extensions: IGO\_PRODUCTS and IGO\_PRODUCTATTRIBS. To view standard data extensions in your account, go to Data Extensions in Contact Builder.
- **[Does Einstein Recommendations Integrate with Tag Management Vendors?](https://help.salesforce.com/s/articleView?id=mktg.mc_pb_catalog_faq10.htm&release=264.0.0&type=5)**  
    Yes, Einstein Recommendations can integrate with tag management solutions. Salesforce doesn’t provide templates, but many vendor partners have templates that you can use or other customized methods to add Collect Tracking Code to your content. Tag management can reduce page load time and reduce implementation and maintenance time and effort.
- **[Which Web Content Management Systems Integrate with Einstein Recommendations?](https://help.salesforce.com/s/articleView?id=mktg.mc_pb_catalog_faq12.htm&release=264.0.0&type=5)**  
    Einstein Recommendations is platform agnostic and can be implemented across any CMS.
- **[When Do Recommendation Images Refresh?](https://help.salesforce.com/s/articleView?id=mktg.mc_pb_catalog_faq13.htm&release=264.0.0&type=5)**  
    Images refresh when a new display is published or manually refreshed. The images also refresh after one of these fields change via a catalog file import or streaming update API call.
- **[Can I Change an Item’s Product Code After the Initial Import?](https://help.salesforce.com/s/articleView?id=mktg.mc_pb_catalog_faq14.htm&release=264.0.0&type=5)**  
    No. You can’t change the product code for a SKU ID after the initial import. Changing the product code creates a mismatch between the product code and the UUID.