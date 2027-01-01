---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ce24413af6e06128f1d6e4cb7df7f21ab1769f755557c06b537c9a84efcb11af
title: Group Text by Meaning with Semantic Transforms in Clustering and Multiclass Models
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_cdp_2027_winter_predictive_model_semantic_transform.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_cdp_2027_winter_predictive_model_semantic_transform.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 32a1e029dbb6c7fc5dded011b7767c8cc162795c6d207a35cd09b48176461590
description: In Data 360, turn free-text fields, such as case subject and description, into predictive model variables that capture meaning. A semantic transform groups similar text, so "payment failed" and "checkout issues" land together instead of in separate categories. Use the transform alone or combine it with structured fields to build clustering and multiclass models. Previously, the Classify Text transform resolved only name variations, such as "USA" and "United States," and didn't interpret the meaning of text.
products:
  - Cross Cloud
release: "264"
---
# Group Text by Meaning with Semantic Transforms in Clustering and Multiclass Models

In Data 360, turn free-text fields, such as case subject and description, into predictive model variables that capture meaning. A semantic transform groups similar text, so "payment failed" and "checkout issues" land together instead of in separate categories. Use the transform alone or combine it with structured fields to build clustering and multiclass models. Previously, the Classify Text transform resolved only name variations, such as "USA" and "United States," and didn't interpret the meaning of text.

**Where:** This change applies to Lightning Experience in Enterprise, Performance, Unlimited, and Developer editions.

**When:** This functionality is available starting in December 2026.

**Why:** With a semantic transform, you can:

- Triage and route cases automatically based on what the case text says, not on keywords alone.
- Analyze voice-of-customer and product feedback at scale, and see what your customers are saying in minutes instead of weeks.
- Get more accurate and scalable results than with prompt-based classification.
- Run inference across predict jobs, batch transforms, flows, and APIs, and explore cluster themes in Query Editor or Tableau.

**How:** In Data 360, when building a clustering or multiclass model in **AI Models**, go to the **Prepare Variables** step and select a text field. In the Settings panel, select **Semantic Transform**. You can apply a semantic transform to a maximum of two text fields, such as Case Subject and Description. View the grouped fields as Subject + Description on the model's review page and Top Factors list.