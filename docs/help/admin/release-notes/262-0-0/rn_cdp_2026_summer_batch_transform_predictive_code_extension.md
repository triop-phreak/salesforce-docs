---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5fee7dfae849cdcd357d3feae7f1dee05c8fcc6a8fa87563b985689ccdbd0788
title: Make Predictive Model Calls from Code Extension Batch Transform Scripts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_cdp_2026_summer_batch_transform_predictive_code_extension.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_cdp_2026_summer_batch_transform_predictive_code_extension.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 50600eae81160a44c05b36727f22e8718ff7176d1d5acea30f23ecfc1f84fc50
description: Score, classify, or rank records during a batch data transform. Pass structured feature columns from a data lake object (DLO) or data model object (DMO) to a configured predictive model in AI Models (formerly Einstein Studio) and write predictions to a target DLO or DMO. Code extension scripts already support generative AI model calls.
products:
  - Cross Cloud
release: "262"
---
# Make Predictive Model Calls from Code Extension Batch Transform Scripts

Score, classify, or rank records during a batch data transform. Pass structured feature columns from a data lake object (DLO) or data model object (DMO) to a configured predictive model in AI Models (formerly Einstein Studio) and write predictions to a target DLO or DMO. Code extension scripts already support generative AI model calls.

**Where:** This change applies to Data 360 in Enterprise, Unlimited, and Developer editions. This feature isn’t available in Government Cloud.

**When:** This feature is available for batch data transforms starting in August 2026.

**How:** In your code extension script, read source data from a DLO or DMO, call a deployed predictive model to generate predictions, and write the results to your target DLO or DMO.

#### See Also

- [_Salesforce Developer Help_: Call Predictive Models in Batch Transform Scripts](https://developer.salesforce.com/docs/data/data-cloud-code-ext/guide/use-predictive-model-in-custom-script.html)