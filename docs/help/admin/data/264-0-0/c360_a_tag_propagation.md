---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 41bdeae43b82524e71cfb56ab9335bb4252946b1a1d64a4000bf2b1029689534
title: Tag Propagation in Data 360
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_tag_propagation.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_tag_propagation.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5129ee7542c64fa9746a79ddd5c7f4035376fe20d1b15bc195ab708790f52f6a
description: Tag propagation helps maintain consistent data classification by extending tags from a primary data object to related or downstream objects and fields. This ensures that related objects in your data model carry the same metadata labels and reduces the need for repetitive tagging.
products:
  - Data 360
release: "264"
---
# Tag Propagation in Data 360

Tag propagation helps maintain consistent data classification by extending tags from a primary data object to related or downstream objects and fields. This ensures that related objects in your data model carry the same metadata labels and reduces the need for repetitive tagging.

There are two types of tag propagation in Data 360.

## Manual Propagation

Propagate tags manually from a primary data object, such as a data model object (DMO), to its downstream DMOs. This method is useful when you add new tags to the source after the related objects are created.

## Automatic Propagation

Data 360 automatically propagates tags to DMOs that are generated from defined process definitions such as segments, calculated insights, data streams, and identity resolution. It applies tags from the source object to these generated DMOs. For example, when identity resolution runs, it generates a unified individual DMO by merging multiple records into a single profile. It can also create engagement DMOs, such as Email Engagement, which show calculated metrics such as open rates or visit counts. In these cases, Data 360 automatically applies tags from the source individual DMO to the generated DMOs.

- **[Propagate Tags to Downstream Objects and Fields](https://help.salesforce.com/s/articleView?id=data.c360_a_apply_tags_to_downstream_objects_fields.htm&release=264.0.0&type=5)**  
    In Data 360, apply tags automatically from primary data objects to their related downstream objects to ensure consistent policy enforcement.

#### See Also

- [_Salesforce Help_: Propagate Tags to Downstream Objects and Fields in Data 360](https://help.salesforce.com/s/articleView?id=data.c360_a_apply_tags_to_downstream_objects_fields.htm&release=264.0.0&type=5 "In Data 360, apply tags automatically from primary data objects to their related downstream objects to ensure consistent policy enforcement.")