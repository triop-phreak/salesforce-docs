---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f0b6c7348da8091fbdf18fc6b517591637fe9c1d5d968a95d6952192a608c680
title: Streamline Your Data Prep by Writing to Multiple Data 360 Outputs in a Single Recipe
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_bi_integrate_multiple_wdc_output.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_bi_integrate_multiple_wdc_output.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5f521aa60401e38bb2d6bb870949cb9f40c4ee8760360e712163e5f9ecb195e3
description: Consolidate your data prep processes by writing to multiple Data 360 data lake objects (DLO) in a single CRM Analytics recipe. Minimize issues with recipe run limits by consolidating your data prep into one recipe. For example, input your data and use filter nodes to write two distinct, filtered subsets, one to the Marketing DLO and one to the Sales DLO, in a single recipe execution. This reduces complexity and keeps your transformations organized.
products:
  - Cross Cloud
release: "262"
---
# Streamline Your Data Prep by Writing to Multiple Data 360 Outputs in a Single Recipe

Consolidate your data prep processes by writing to multiple Data 360 data lake objects (DLO) in a single CRM Analytics recipe. Minimize issues with recipe run limits by consolidating your data prep into one recipe. For example, input your data and use filter nodes to write two distinct, filtered subsets, one to the Marketing DLO and one to the Sales DLO, in a single recipe execution. This reduces complexity and keeps your transformations organized.

**Where:** This change applies to CRM Analytics in Lightning Experience and Salesforce Classic. CRM Analytics is available for an extra cost in Enterprise, Performance, and Unlimited editions.

**How:** In the CRM Analytics recipe editor, ingest your data and add filter nodes. Then output your transformed data to multiple output nodes. Each output node writes to a unique Data 360 DLO.

![A recipe with multiple input, filter, and output nodes for writing to Data 360.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-262-0-0-production-enus/e945111b-3e0a-4011-accc-d5949363bfcc/salesforce_release_notes/images/analytics/rn_bi_integrated_wdc_multi_output.png)

#### See Also

- [_Salesforce Help_: Write Recipe Output to Data 360](https://help.salesforce.com/s/articleView?id=analytics.bi_integrate_recipe_output_results_dc.htm&language=en_US)