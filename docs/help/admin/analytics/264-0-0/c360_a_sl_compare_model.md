---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: eaee6a758bbd01d4812ab29a155cf022e47e1d8c8e0c62ec918327f413b25bed
title: Compare Local and Remote Models
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/c360_a_sl_compare_model.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.c360_a_sl_compare_model.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b3eb2510acf40efc84b7677d7527be25e2b725e8e2b2175bae84340d793cedce
description: Before deploying, review the changes between your local model and the org version.
products:
  - Data 360
release: "264"
---
# Compare Local and Remote Models

Before deploying, review the changes between your local model and the org version.

Right-click `model.json` and choose **Visualize and Compare**.

The comparison view highlights:

- Additions: Entities or fields that exist only in your local version
- Deletions: Entities or fields that exist only in the remote version
- Modifications: Entities or fields that differ between local and remote

This side-by-side comparison helps you confirm what will change before you deploy.