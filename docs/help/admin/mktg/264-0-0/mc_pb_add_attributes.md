---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7daed1afbc67472efeb0ca7e26cb27d2eee6f1cc7b4fb6f0a8251e7aad83bc5a
title: Add an Attribute to Einstein Recommendations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_pb_add_attributes.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_pb_add_attributes.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d9694036d336049e3de274dfc841591e9f58cb9244c37fc4c0f19d5b89e47542
description: An attribute describes a product or content characteristic, such as color, dimension, brand name, subject, or author.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# Add an Attribute to Einstein Recommendations

An attribute describes a product or content characteristic, such as color, dimension, brand name, subject, or author.

1. At the end of the column heading, enter the attribute name. Don’t include spaces in the attribute name.
2. Specify the attribute value at the end of the attribute value list.
    
    If an attribute has multiple values, separate them with a tilde (~). Each value can have up to 1,024 single-byte characters or 512 double-byte characters.

## Product Record

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_data_management_and_analytics-264-0-0-production-enus/7988f60d-cd94-4b42-8836-dc11773564b5/images/icon_example.png)

Example

`SkuID|ProductCode|ProductName|ProductType|ProductLink|ImageLink|RegularPrice| SalePrice|OnlineAvailability|ProductCost|ProductFamilyID|ProductDescription| BrandName|Manufacturer|Color|Material|Rating|NumReviews|ReleaseDate| Keywords 12345|XCode12345|Brand X Product Whiz 9000|Electronics| http://www.companyx.com/product|http://www.companyx.com/product/image.jpg| 99.99||Y|59.99|YCode12345|An amazing product.|Brand X|Company X|Blue~Red| Metal|4|25|2012-08-27|Technology~Music`

To delete a product, change its Online Availability attribute in the Catalog before uploading. For instance, in this example, change the Y in the field that precedes 59.99 to N. After you upload the catalog file, the N value prevents the product from showing up in product recommendations.

## Content Record

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_data_management_and_analytics-264-0-0-production-enus/7988f60d-cd94-4b42-8836-dc11773564b5/images/icon_example.png)

Example

`ContentID|Title|Link|ImageLink|Author|Category|PublicationDate|Keywords|Availability 12345|Crock Pot Lasagna Soup|http://www.companyx.com/lasagna_soup| http://www.companyx.com/soup/image.jpg||Recipes|2014-01-01| Italian~Soup~Slow Cooker|Y`

## Banner Record

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_data_management_and_analytics-264-0-0-production-enus/7988f60d-cd94-4b42-8836-dc11773564b5/images/icon_example.png)

Example

`BannerID|GroupID|Name|BannerType|Link|ImageLink|LocationSize|Category|PPC| StartDate|EndDate|Keywords|Availability 12345|GRPABC|Free Shipping on 3+ Cookbooks|Shipping| http://www.companyx.com/offer|http://www.companyx.com/offer/image.jpg|600x400| Cookbooks~Slow Cooker|0.0025|2014-01-01|2014-03-31||Y`