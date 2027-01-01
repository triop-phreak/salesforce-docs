---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e969b835e3642ac83f08daba069e295ec75b1eeaf1cd4fb73c16406b8d8e26b2
title: Modify the Product Classification Attribute Reference Object Picklist
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_admin_attribute_reference_object_picklist.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_admin_attribute_reference_object_picklist.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f1d67abf2e1dd81a01a6dd783c6a3eb47c87c2c96cae2ae7ffdab70e407f98b8
description: For each object you want to make available for extended attributes, add the API name to the Product Classification Attribute object.
products:
  - Insurance
release: "264"
---
# Modify the Product Classification Attribute Reference Object Picklist

For each object you want to make available for extended attributes, add the API name to the Product Classification Attribute object.

1. In **Object Manager**, find and open the Product Classification Attribute object.
2. In **Fields & Relationships**, find the Reference Object field.
3. Under **Reference Object Picklist Values**, add a picklist value for the object. The value must be the API name of the object.