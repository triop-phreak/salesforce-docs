---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8a7a13af3f1e0b8697c9def1ee33af9a4a9eb25a92857dd66c8e5ac23c8e86a4
title: Data Transforms in a Rating Integration Procedure
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_data_transforms_610698.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_data_transforms_610698.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 180d09c981e30e0d7648b0707be5aaf516b94aa228f4cbb7db9b67c50e79f33b
description: Transform data if necessary based on the format of the input JSON and the format of the results of the expression set or external rating engine.
products:
  - Insurance
release: "264"
---
# Data Transforms in a Rating Integration Procedure

Transform data if necessary based on the format of the input JSON and the format of the results of the expression set or external rating engine.

1. Create one or more Omnistudio Data Mappers to transform the data.
2. In the rating Integration Procedure, call a Data Mapper using a Data Mapper Transform Action.

## Merge Lists

For multi-instance products, that is, insurance products that can rate more than one instance of an insured item in the same rating procedure—you can add a List Action to the Integration Procedure.