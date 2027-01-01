---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 04cf509ff8a37714dd1685274c17302e9ff7db13eaf0962b75dbba0c019d1691
title: Test and Validate Semantic Queries and Models
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/c360_a_sl_test_and_validate_model.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.c360_a_sl_test_and_validate_model.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 194a48240a310ec117c4d1410abc01c95e0c3d4c2be28e219dc353b6acb7e3f6
description: Test your model changes before deploying by running semantic queries against your org using local model definitions.
products:
  - Data 360
release: "264"
---
# Test and Validate Semantic Queries and Models

Test your model changes before deploying by running semantic queries against your org using local model definitions.

1. Right-click `model.json` and choose **Test Model**.
2. In the query builder, browse your model's fields organized by data objects.
3. Select dimensions and measurements to include in your query.
4. Click **Run Query**.
5. Review the results displayed inline.

The test uses your local model definition, including any unpushed changes, so you can verify your changes before deployment.

## Validate Your Model

Check your model against server-side validation rules before deploying.

Right-click `model.json` and choose **Validate Model**.

The extension validates your model against server-side rules and reports any errors so you can fix them before deploying. It also verifies you're deploying to the correct org; if there's a mismatch, you're prompted to confirm or switch orgs.