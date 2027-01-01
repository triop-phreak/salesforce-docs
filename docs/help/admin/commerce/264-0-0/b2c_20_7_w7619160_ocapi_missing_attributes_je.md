---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9838e66dd034e4c0533e9d72a87fbe5ee7efb86b17e40411ee11bca01422c97e
title: Missing Attributes Available for Data Product Endpoints
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/b2c_20_7_w7619160_ocapi_missing_attributes_je.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.b2c_20_7_w7619160_ocapi_missing_attributes_je.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 40dee90b8d5a74251ad1c2b361d96571ac4644a0780ec555593f970915df6bb6
description: The attributes valid_to (online_to), valid_from (online_from), tax_class_id, localized_tax_class_id, primary_catagory, and classification_category (category data via categories expansions) are now available from the DATA GET Products OCAPI Endpoint. You can include the attributes in the DATA PUT/PATCH Products OCAPI Endpoints.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Missing Attributes Available for Data Product Endpoints

The attributes valid\_to (online\_to), valid\_from (online\_from), tax\_class\_id, localized\_tax\_class\_id, primary\_catagory, and classification\_category (category data via categories expansions) are now available from the DATA GET Products OCAPI Endpoint. You can include the attributes in the DATA PUT/PATCH Products OCAPI Endpoints.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-b2c_commerce_release_notes-264-0-0-production-enus/4ec7e638-d25e-4c65-96ec-ec874bcf5183/images/icon_note.png)

Note You can't update the Primary\_catagory and the classificaton\_category. These categories are read only via the Products endpoint.

#### See Also

- [Products resource (Data API 20.4)](https://documentation.b2c.commercecloud.salesforce.com/DOC1/topic/com.demandware.dochelp/OCAPI/current/data/Resources/Products.html)