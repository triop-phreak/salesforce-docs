---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cd37592b68e323d3ab36792a4120ac8685cd3fbeab9af186f80c7baddecb7643
title: Retrieve a Semantic Model from Your Org
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/c360_a_sl_retrieve_model.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.c360_a_sl_retrieve_model.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: da827bf56b6a2ee7c405387fa9c8160eeb17f214217e4abdb750dc880165bc5a
description: Retrieve a semantic model from your org to edit it locally.
products:
  - Data 360
release: "264"
---
# Retrieve a Semantic Model from Your Org

Retrieve a semantic model from your org to edit it locally.

1. Run `Tableau Semantic: List Models` in the Command Palette to view available models in your org.
2. In the Explorer panel, right-click the workspace folder where you want to store the model files.
3. Select **Tableau Semantic: Retrieve Model to Folder**.
4. From the list that appears, select the model you want to retrieve.

The extension creates a folder named after the model and downloads all model components as organized JSON files. For details on what's generated, see [Semantic Model Folder Structure](https://help.salesforce.com/s/articleView?id=analytics.c360_a_sl_model_folder_structure.htm&release=264.0.0&type=5 "When you retrieve a model, the extension creates a folder with organized JSON files.").