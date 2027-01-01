---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4fa4ca130e84001b6d74a3f166e69648c898e3398c447f30ffe4fe8b92e8d342
title: Sortable Property Was Added for Page Attributes
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rn_page_des_sort_b2c_21_6_w9029827_la.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rn_page_des_sort_b2c_21_6_w9029827_la.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6f14efee8c59685ccf7c84bc99da9657b735d16951a9854cdb2263b29c071f3e
description: You can specify that a page-level attribute can be used to sort search results.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Sortable Property Was Added for Page Attributes

You can specify that a page-level attribute can be used to sort search results.

How: In the page meta definition file, add the `sortable` property to the attribute definition.

```
{
  "id": "heading",
  "name": "Banner Heading",
  "required": true,
  "type": "text",
  "searching": {
    "searchable": true,
    "refinable": true,
    "boost_factor": 2.0
    "sortable": true
  }
},
```

The `sortable` property is applicable only for page-level attributes. Don’t use the `sortable` property for component attributes. You can’t use the `sortable` property with components of type markup.

#### See Also

- [Enable Indexing for Attribute Content](https://documentation.b2c.commercecloud.salesforce.com/DOC3/topic/com.demandware.dochelp/content/b2c_commerce/topics/page_designer/b2c_enable_indexing_for_attributes.html)