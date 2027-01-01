---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a50757e25c4b7d5c4a51ab17a5f151c568848c688d25a4ddd111c9a6d010ce22
title: Install and Use a Managed Package Prediction
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/custom_ai_prediction_builder_install_managed_package_prediction.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.custom_ai_prediction_builder_install_managed_package_prediction.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 63a90df6f2b73d711e6e0f109452efbc212fc2a3724b6296509a52dfd2d3f768
description: Einstein Prediction Builder is used to build custom predictions. But, you can also use it to run managed package predictions.
products:
  - Sales Cloud
  - Sales Enablement
release: "264"
---
# Install and Use a Managed Package Prediction

Einstein Prediction Builder is used to build custom predictions. But, you can also use it to run managed package predictions.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

To install and use a managed package prediction, you need the installation URL for the package. The package developer can provide these details.

1. In a browser, go to the installation URL that the package developer has provided.
2. Log in using the credentials for the org where you want to install the package. Make sure Einstein Prediction Builder is enabled.
3. On the install page, choose whether to install for admins, all users, or specific profiles. Read and click to acknowledge terms, and click **Install**.
    
    ![Install package](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-custom_ai-264-0-0-production-enus/d1a5ffa9-d56a-41ba-abd6-bfea012e1196/custom_ai/images/einstein_prediction_builder_package_install.png)
4. When the package is finished installing, click **Done**.
5. From Setup, in the Quick Find box, enter Einstein Prediction Builder . Then select **Einstein Prediction Builder**. Or, on the Einstein Prediction Builder tile in Setup Home, click **Get Started**.
6. If it’s your first time using Einstein Prediction Builder, click **Get Started** on the splash page. Review and agree to terms if needed. Otherwise, skip to the next step.
7. In the Predictions list view, the manage package is displayed with a special icon that shows the package name when you hover on it. Its status is Ready to Build. In the action menu next to the status, select **Build**.
8. The managed package prediction is in Pending status until building has finished. You are notified when the prediction's ready. This can take anywhere from 30 minutes to 24 hours. When the prediction is in the Ready for Review status, in the action menu, select **View Scorecard** .
9. Reviw the scorecard. Then, decide if you want to enable your managed package prediction.
10. When you're ready to enable the managed package prediction, to put it to work from the scorecard or the list view action menu.