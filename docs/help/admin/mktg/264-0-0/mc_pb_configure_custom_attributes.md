---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b3f698b2e0d0b78c332c233565ace176836a60f00a967d9cd560cd0e25b72670
title: Configure Custom Attributes for Einstein Recommendations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_pb_configure_custom_attributes.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_pb_configure_custom_attributes.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1bd6ac98cde64bd6b8618ae87523ae6649b3abce3c1d33d787f10f390f5421a3
description: You can create custom attributes to use with your recommendations. Unmapped fields are automatically used to make recommendations. For streaming updates, Custom Attributes Configuration is available after Marketing Cloud Engagement starts receiving data from your site.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# Configure Custom Attributes for Einstein Recommendations

You can create custom attributes to use with your recommendations. Unmapped fields are automatically used to make recommendations. For streaming updates, Custom Attributes Configuration is available after Marketing Cloud Engagement starts receiving data from your site.

Consider using these types of field tags:

- Categories and subcategories—Men’s, Women’s, Kids, Coats, Shoes
- Brands—Nike, Adidas, Under Armour
- Seasons—Fall, Spring
- Topics—Politics, Sports, Lifestyle
- Interests—Hiking, Golf, Cosmetics

Avoid these tags:

- Binary (yes or no) values—We recommend that you use binary values only when they have the most impact.
- Sizes or colors and other SKU-level attributes—The recommendation engine aggregates behavior at the Product Code level. Attributes at the SKU level can impact results.

1. In Einstein Recommendations, hover over Admin and select **Implementation**.
2. Scroll to Custom Attributes.
3. Click **Custom Attribute Configuration**.
4. Select all the fields included in the catalog.
5. Save the configuration.