---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c0b287591d3cc9bd870048fd4e8372de119e9edc73154c1e0d40a28506d0d296
title: Improve Agility with Local List Variables in Expression Sets
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_bre_local_list_variables_with_context_expression_set.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_bre_local_list_variables_with_context_expression_set.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e2927496f02094592ee9e8468616f0a80e88d9e51fce6ab4c2d2b6a5187d439c
description: Create local list variables directly within the Expression Set builder to store interim values for the calculation, from a context definition, instead of modifying the context definition. Local list variables are hierarchical resources, while variables and constants are flat resources. These variables are scoped to a specific expression set version and exist only during execution, keeping your global context definitions clean.
products:
  - Cross Cloud
release: "262"
---
# Improve Agility with Local List Variables in Expression Sets

Create local list variables directly within the Expression Set builder to store interim values for the calculation, from a context definition, instead of modifying the context definition. Local list variables are hierarchical resources, while variables and constants are flat resources. These variables are scoped to a specific expression set version and exist only during execution, keeping your global context definitions clean.

**Where:** This change applies to Lightning Experience in Enterprise, Unlimited, and Developer editions where Business Rules Engine and Context Service are enabled.

**How:** In the Expression Set Builder, open the Resource Manager panel. Click **Add Resource** and set Resource Type to **Local List Variable**. Assign a node or an attribute to the variable in the context definition.

#### See Also

- [_Salesforce Help_: Context Service](https://help.salesforce.com/s/articleView?id=ind.context_service.htm&language=en_US)