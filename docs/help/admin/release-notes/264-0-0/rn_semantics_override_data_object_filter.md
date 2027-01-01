---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a2dcdc85b41ddaeb86adbe7e9b8bc5f24a087da9d83e0ec298022465cb33a9d1
title: Override Data Object Filters in Extended Semantic Models
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_semantics_override_data_object_filter.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_semantics_override_data_object_filter.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9dc0e41e066809f3498d5a2a48e73b7593f818ce8dc9b4c7d43ae7b67fb06625
description: Easily create extended semantic models with unique filters. Override a filter that is defined on the base model's data objects, or add a filter on a data object from the base model, and the filter disconnects from the base model. The extended model has the filter you updated or added. Data object filters that you leave untouched continue to inherit from the base model.
products:
  - Cross Cloud
release: "264"
---
# Override Data Object Filters in Extended Semantic Models

Easily create extended semantic models with unique filters. Override a filter that is defined on the base model's data objects, or add a filter on a data object from the base model, and the filter disconnects from the base model. The extended model has the filter you updated or added. Data object filters that you leave untouched continue to inherit from the base model.

**Where:** This change applies to Data 360 in Enterprise and Unlimited editions where Tableau Semantics is enabled.

**How:** In the Semantic Model Builder, open an extended model. Edit a data object filter that the base model defines, or add a filter on a data object from the base model, and save your changes. The extended model's filter disconnects from the base definition and stops receiving updates from the base model.

#### See Also

- [_Salesforce Help_: Override a Data Object Filter in an Extended Semantic Model](https://help.salesforce.com/s/articleView?id=analytics.c360_a_sl_override_data_object_filter.htm&language=en_US)