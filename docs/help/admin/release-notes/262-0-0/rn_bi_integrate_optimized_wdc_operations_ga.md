---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: dbdb4840100a2f6498935ed1f246ddc185944f11286c5e7c7d8029176c28338c
title: Improve Write to Data 360 Output Performance with Optimized Append, Upsert, and Delete Actions (Generally Available)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_bi_integrate_optimized_wdc_operations_ga.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_bi_integrate_optimized_wdc_operations_ga.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7b6300a03d520fa8edc9db880710e1af42f5ba64c4704c44814f09f4a35ef860
description: Decrease processing time when writing to Data 360 by overwriting existing Data Lake Objects (DLO) using optimized output operations. Instead of processing all rows of the output data, the optimized append, upsert, and delete operations run incrementally on subsets of the output data, resulting in faster runs. This feature is now generally available.
products:
  - Cross Cloud
release: "262"
---
# Improve Write to Data 360 Output Performance with Optimized Append, Upsert, and Delete Actions (Generally Available)

Decrease processing time when writing to Data 360 by overwriting existing Data Lake Objects (DLO) using optimized output operations. Instead of processing all rows of the output data, the optimized append, upsert, and delete operations run incrementally on subsets of the output data, resulting in faster runs. This feature is now generally available.

**Where:** This change applies to CRM Analytics in Lightning Experience and Salesforce Classic. CRM Analytics is available for an extra cost in Enterprise, Performance, and Unlimited editions.

**How:** In the output node, for Write To, select Existing DLO. Then select the operation that you want to use.

![The Write To options for Existing DLO.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-262-0-0-production-enus/e945111b-3e0a-4011-accc-d5949363bfcc/salesforce_release_notes/images/analytics/rn_bi_integrate_output_dc_existing_DLO.png)

#### See Also

- [_Salesforce Help_: Write Recipe Output to Data 360](https://help.salesforce.com/s/articleView?id=analytics.bi_integrate_recipe_output_results_dc.htm&language=en_US)