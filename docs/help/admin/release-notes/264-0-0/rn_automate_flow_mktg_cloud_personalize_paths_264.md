---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6615a4b5b6746c059557858dbc3589e87c90c171b7702b0a849494e9ec7f792e
title: Personalize Paths to Predict the Best Conversion Outcome
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_automate_flow_mktg_cloud_personalize_paths_264.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_automate_flow_mktg_cloud_personalize_paths_264.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cfcadfb839e2b2af234febe62d0733c04f9ef39868dd527d003e33394b7d262e
description: Use Personalize Paths to send each audience member record down the path most likely to drive your desired conversion outcome. Path selection uses machine learning to continuously predict which path performs best for each person, improving over time.
products:
  - Cross Cloud
release: "264"
---
# Personalize Paths to Predict the Best Conversion Outcome

Use Personalize Paths to send each audience member record down the path most likely to drive your desired conversion outcome. Path selection uses machine learning to continuously predict which path performs best for each person, improving over time.

**Where:** This change applies to Lightning Experience in Marketing Cloud Advanced Edition.

**Who:** To use Personalize Paths, you need the **Add Path Experiment Element to Flows** permission. This permission is included in the Marketing Admin and Marketing Manager permission sets.

**Why:** Instead of manually defining audience segments for each path, Personalize Paths continuously learns from real conversion outcomes and shifts individuals to the path most likely to succeed for them specifically.

**How:** In Flow Builder, add the **Personalize Paths** element to your flow. Select an out-of-the-box performance metric or create a custom engagement signal as your success metric, and optionally add related engagement signals to help inform path selection. Engagement signals must be set up separately. Then define the paths that you want to test, such as different messaging channels or content variations. When you activate the flow, the system assigns individuals to paths based on predicted conversion likelihood, improving its predictions over time.

#### See Also

- [_Salesforce Help_: Personalize Paths Element](https://help.salesforce.com/s/articleView?language=en_US&id=platform.flow_ref_elements_personalize_paths.htm&type=5)