---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4e9b6d08f2a4f89bf853beced4937010e0def18482ac4f66a573587c457d2bab
title: Deploy a Semantic Model
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/c360_a_sl_deploy_semantic_model.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.c360_a_sl_deploy_semantic_model.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 330e1283fe2ee620f6cafcaf3d8c65e142ca7b0a7dec05a2fe7c74545312a2cc
description: Push local changes back to your org. Before you deploy the model, make sure that you have saved all local changes.
products:
  - Data 360
release: "264"
---
# Deploy a Semantic Model

Push local changes back to your org. Before you deploy the model, make sure that you have saved all local changes.

1. Right-click `model.json` in your model folder and select **Deploy Model**.
    
    The extension shows the full deployment payload in a confirmation dialog.
2. Review the payload and click **Confirm** to proceed.

The extension verifies that you're deploying to the same org from which the model was retrieved. If there's a mismatch, you'll be prompted to confirm or switch orgs.