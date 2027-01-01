---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b6bc851749ee23242de6488171c38b9f57557db29d3ad0063a6fa785a95d3d47
title: Data 360 Objects Created by the Metadata Deployment
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_pers_mcn_for_pers_guided_transfer_objects.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_pers_mcn_for_pers_guided_transfer_objects.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b6ca7f9fdc2fdec5cefb28ba680bddd9ada20b62bedee7da24e717b971d33cae
description: Review the connections, data streams, and data model objects (DMOs) that a guided transfer metadata deployment creates in Data 360. Some objects are created only when you include the Amazon S3 connection or enable specific catalog types.
products:
  - Marketing
  - Salesforce Personalization
release: "264"
---
# Data 360 Objects Created by the Metadata Deployment

Review the connections, data streams, and data model objects (DMOs) that a guided transfer metadata deployment creates in Data 360. Some objects are created only when you include the Amazon S3 connection or enable specific catalog types.

`<dataset>` is your Marketing Cloud Personalization dataset name. In a non-default data space, object names also include the data space prefix.

   
| Type | What’s Created | Contents | Created When |
| --- | --- | --- | --- |
| Connection | `<dataset>_Web_Connection` | Website & Mobile App web connector and its event schema | Always |
| Connection | `AwsS3_Connection_<dataset>` | Amazon S3 connector | **Include S3 connection and streams** is selected |
| Web data stream | Identity stream (`<dataset>_Web_Connection_identity_…`) | Maps identity events to the Individual and Contact Point Email DMOs | Always |
| Web data stream | Behavioral stream (`<dataset>_Web_Connection_Behavioral_…`) | Maps behavioral events to the engagement DMOs. Each mapping has an event type filter. | A Product, Article, Category, or custom catalog type is enabled. Category is enabled by default. |
| Engagement DMO | Website Engagement, Web Search Engagement, Privacy Consent Log | Standard engagement DMOs | Always |
| Engagement DMO | Product Browse, Shopping Cart, Shopping Cart Product, Product Order, Sales Order Product Engagement | Standard engagement DMOs | Product is enabled |
| Engagement DMO | Knowledge Article Engagement | Standard engagement DMO | Article is enabled |
| Engagement DMO | `<Type>_Engagement` | Custom DMO linked to Individual and to its catalog object | Once for each enabled Category, Department, Blog, or custom catalog type |
| Amazon S3 profile stream | `Individual_Stream` | Maps to the Individual object. User attributes are added as fields. | **Include S3 connection and streams** is selected |
| Amazon S3 profile stream | `Party_Identification_Stream` | Maps to Party Identification | **Include S3 connection and streams** is selected |
| Amazon S3 profile stream | `<ProfileObject>_Stream` | Custom DMO with the profile object’s attributes, linked to Individual | **Include S3 connection and streams** is selected. Created once for each enabled profile object. |
| Amazon S3 catalog stream | `Product_Stream` | Maps to Product. Catalog attributes are added as fields. | **Include S3 connection and streams** is selected and Product is enabled |
| Amazon S3 catalog stream | `Product_Category_Stream` | Maps to Product Category (Category and Department) | **Include S3 connection and streams** is selected and Category or Department is enabled |
| Amazon S3 catalog stream | `Product_Category_Product_Stream` | Maps to Product Category Product, linking products to categories | **Include S3 connection and streams** is selected and Product and Category are both enabled |