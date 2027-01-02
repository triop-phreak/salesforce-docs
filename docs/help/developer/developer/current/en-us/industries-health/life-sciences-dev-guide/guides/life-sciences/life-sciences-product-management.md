---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2e6aa9910f807cf09f509ef94984b692046f7ed3876f3952ecc086f07c79d48b
title: Product Management
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/life-sciences-dev-guide/guides/life-sciences/life-sciences-product-management.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/life-sciences-product-management.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 915f380e33266d0be48890e83d325a1d506a3cfadf112785f2bf04ea1c2e4e9c
products:
  - Life Sciences
---

{% include "../../../shared/partials/resource-lsc-customer-engagement-lists.md" %}

# Product Management

Product Management centers on products, which are essential for business activities within the system. Products are modeled in a hierarchy that can mirror a company's SKU structure and are used in scenarios such as selling to pharmacies and delivering messages and samples to healthcare professionals. Product alignment is key to ensuring that users have access to products and related data to perform their jobs effectively. To maintain compliance and adherence to regulatory standards, user access to products can be controlled. Users can access and discuss only products available to them and not restricted for the target customer.

Life Sciences Marketable Product stores information about all of the products that a Life Science company manufactures, markets, sells, or competes with. This information can include any type of product or product area that is discussed or detailed, including brands, indications, and therapeutic areas. Store additional information about physical products that are sampled, ordered, or distributed as promotional items in the Product2 object.

![Product Management entity relationship diagram](https://developer.salesforce.com/media/life-sciences-dev-guide/lsc_product_mgmt_data_model.png)

For more details and a larger image, visit the [Data Model Gallery](https://developer.salesforce.com/docs/platform/data-models/guide/product-management.html).

## Product Management Objects in Life Sciences Customer Engagement

{{ resource-lsc-customer-engagement-lists-product-management }}

- [Life Science Marketable Product Relationship](https://developer.salesforce.com/docs/atlas.en-us.life_sciences_dev_guide.meta/life_sciences_dev_guide/sforce_api_objects_lifescimktprodtrela.htm)
- [Life Science Violation Monitoring Log](https://developer.salesforce.com/docs/atlas.en-us.life_sciences_dev_guide.meta/life_sciences_dev_guide/sforce_api_objects_lifesciviolationmonitoringlog.htm)
- [Case Product Quality Complaint](https://developer.salesforce.com/docs/atlas.en-us.life_sciences_dev_guide.meta/life_sciences_dev_guide/sforce_api_objects_caseproductqualitycomplaint.htm)

To learn more about all objects used in Life Sciences, see [Life Sciences Objects](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_list.htm).

**See Also**

- [_Object Reference for the Salesforce Platform_: Product2](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_product2.htm)
