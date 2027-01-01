---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5bbde8803b61b28a505757e7237d85bc184346668dec0630f44504356acc7262
title: Build a Managed Package Prediction
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/custom_ai_prediction_builder_managed_packages.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.custom_ai_prediction_builder_managed_packages.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0b6da82da8313ad3e1e6ca87ba2181b97028e9dfe5923141d411d7597b97dd8f
description: Build predictions using Einstein Prediction Builder, and bundle them using in a managed package. You can the install and use your predictions in multiple orgs. A managed package makes your custom predictions portable across orgs, and you can bundle with other predictions.
products:
  - Sales Cloud
  - Sales Enablement
release: "264"
---
# Build a Managed Package Prediction

Build predictions using Einstein Prediction Builder, and bundle them using in a managed package. You can the install and use your predictions in multiple orgs. A managed package makes your custom predictions portable across orgs, and you can bundle with other predictions.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Building a managed package is available only in <strong>Developer</strong> Edition. Einstein Prediction Builder is available in <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr></tbody></table>

To build a managed package prediction, build one or more predictions using Einstein Prediction Builder in a Developer Edition org. You use Package Manager in the same org to create a managed package, and add your predictions to it. To use a managed package prediction, you install the package in any org where Einstein Prediction Builder is enabled, build it, review its scorecard, and enable it when you're ready.

- **[Package Your Predictions](https://help.salesforce.com/s/articleView?id=sales.custom_ai_prediction_builder_build_managed_packages.htm&release=264.0.0&type=5)**  
    After building custom predictions using Einstein Prediction Builder, you can add one or more of your predictions to a managed package to reuse them in other orgs.
- **[Install and Use a Managed Package Prediction](https://help.salesforce.com/s/articleView?id=sales.custom_ai_prediction_builder_install_managed_package_prediction.htm&release=264.0.0&type=5)**  
    Einstein Prediction Builder is used to build custom predictions. But, you can also use it to run managed package predictions.