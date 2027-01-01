---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c19674852b7fd6e92a21b7f6854e2c767900860b48d58f81b6ed7c5d2951557b
title: Influence the Placement of a Page Designer Page in Search Results
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/b2c_20_8_w7761966_page_des_boost_la.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.b2c_20_8_w7761966_page_des_boost_la.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6987387bb32b72de632ffb6f794267716174663569a080bf47a86f414e4aa8dd
description: You can specify a boost factor in a searchable page or component attribute to influence the placement of the page in search results.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Influence the Placement of a Page Designer Page in Search Results

You can specify a boost factor in a searchable page or component attribute to influence the placement of the page in search results.

How: The default value for a boost factor is 1.0. To indicate that text in the attribute is less relevant than other terms in the index, specify a boost factor less than 1.0. You can use any decimal number less than 1, for example, 0.5 or 0.3, but you can't use negative numbers. To increase the relevance of attribute text, specify a boost factor greater than 1.0. For example, specifying a boost factor of 2.0 makes the field twice as relevant in relation to other fields in the index.

Include the boost factor value in the page or component meta definition file, as in the following example:

```javascript
{
 "id": "heading",
 "name": "Banner Heading",
 "required": true,
 "type": "text",
 "searching": {
  "searchable": true,
  "refinable": true,
  "boost_factor": 2.0
 }
}
```

#### See Also

- [Enable Indexing for Attribute Content](https://documentation.b2c.commercecloud.salesforce.com/DOC3/topic/com.demandware.dochelp/content/b2c_commerce/topics/page_designer/b2c_enable_indexing_for_attributes.html)