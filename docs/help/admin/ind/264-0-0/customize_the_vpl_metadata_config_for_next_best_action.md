---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 809f76dbe796edaf257e5415fec4862143833fe7a9db40b13b960de397ec03da
title: Customize the VPL Metadata Config for Next Best Action
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/customize_the_vpl_metadata_config_for_next_best_action.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.customize_the_vpl_metadata_config_for_next_best_action.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b385dd192156e84aae5beb5676bba140f587c72de65904777a963ec4b824d512
description: The Next Best Action uses the churn score to recommend a product. To update the churn score immediately after every customer interaction, customize the VPL Metadata Config type.
products:
  - Communications
release: "264"
---
# Customize the VPL Metadata Config for Next Best Action

The Next Best Action uses the churn score to recommend a product. To update the churn score immediately after every customer interaction, customize the VPL Metadata Config type.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/images/icon_note.png)

Note Before updating the VPL Metadata Config object, make a note of the Use Case API Name from the AI Accelerator Setup page and the Prediction ID from the prediction definition page of the associated model. See [View a Prediction Definition](https://help.salesforce.com/s/articleView?id=analytics.bi_edd_model_manager_view.htm&type=5&language=en_US).

1. From Setup, in the Quick Find box, enter Custom, and then select **Custom Metadata Types**.
2. Click VPL Metadata Config, and click **Manage VPL Metadata Config**.
3. Edit the AiAcceleratorUseCaseId record by changing the VPL metadata config name to the Use Case API Name.
4. Save your changes.
5. Edit the AiAcceleratorGoalId record by changing the VPL metadata config name to Prediction ID.
6. Save your changes.