---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0c4c44dfcf595e3e9c2b11652a04c79fd886129e25930fc61cdb5710a0ecd336
title: Relationship Graph Node Filter Operators
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_relationship_graph_node_filter_operators_6139.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_relationship_graph_node_filter_operators_6139.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 62b366ab70b7750d547e7ac2d6115aedd1f20f05d5a660a3ee3f55a8d54ea736
description: In previous releases, node filters had only an equals operator. Beginning with this release, supported operators are equals, not equals, like, greater than, greater than or equal, less than, and less than or equal.
products:
  - Insurance
release: "264"
---
# Relationship Graph Node Filter Operators

In previous releases, node filters had only an **equals** operator. Beginning with this release, supported operators are **equals**, **not equals**, **like**, **greater than**, **greater than or equal**, **less than**, and **less than or equal**.

Where: Available in Vlocity Health and Insurance Spring '21 and later releases.

Who: Salesforce administrators can use these operators in Relationship Graph configurations.

Why: Additional filter operators make node filters more flexible. For example, you can filter for senior citizens with **Age greater than**64.

How: In the Relationship Graph's Config tab, under **Node Display Field Configuration**, in **Filter Configuration**, click **Add Filter**. Select a **Field Name**, **Operator**, and **Compare Value**. Click **Apply Filter**.