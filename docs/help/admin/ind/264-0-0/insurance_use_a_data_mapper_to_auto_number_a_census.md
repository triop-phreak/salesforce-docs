---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9bbafa0b046efbcd4ca992d20bef07390c1c045e58ff91d9ea1942332e294086
title: Use a Data Mapper to Auto-Number a Census
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_use_a_data_mapper_to_auto_number_a_census.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_use_a_data_mapper_to_auto_number_a_census.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9d2fbd0a8334a3489ee9e9af11066177016e9431efd72ad77a7a11fd3a69013f
description: You can also use an Omnistudio Data Mapper to auto-number census records so that they number sequentially, specific to the census object, by using a formula.
products:
  - Insurance
release: "264"
---
# Use a Data Mapper to Auto-Number a Census

You can also use an Omnistudio Data Mapper to auto-number census records so that they number sequentially, specific to the census object, by using a formula.

Use this formula to auto-number census records: `'CensusNumber-'+GLOBALAUTONUMBER()`.

The Data Mapper can then be specified in an OmniScript which references a census.