---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2ff37cf34d8a8e9dd8ace4fbe6cfefe0407e6261c084725cfce912f541551368
title: Install and Use a Managed Package Recommendation
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/custom_ai_recommendation_builder_install_managed_package_recommendation.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.custom_ai_recommendation_builder_install_managed_package_recommendation.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d74288124856f11e9267db6f240046f2d91fa9a1e47a8ff99ae56a9e110a6066
description: Build your own custom recommendations with Einstein Recommendation Builder. Or, use it to run recommendations that are part of a managed package.
products:
  - Sales Cloud
  - Sales Enablement
release: "264"
---
# Install and Use a Managed Package Recommendation

Build your own custom recommendations with Einstein Recommendation Builder. Or, use it to run recommendations that are part of a managed package.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

To install and use a managed package recommendation, you need the package’s installation URL that the package developer provides.

1. In a browser, go to the installation URL that was provided by the package developer.
2. Log in using the credentials for the org where you want to install the package. Make sure that Einstein Recommendation Builder is enabled.
3. On the install page, choose who to install the package for, acknowledge the terms, and click **Install**.
    
    ![Install Managed Package Recommendation](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-custom_ai-264-0-0-production-enus/d1a5ffa9-d56a-41ba-abd6-bfea012e1196/custom_ai/images/einstein_recommendation_builder_package_install.png)
4. After the package is installed, click **Done**.
5. From Setup, in the Quick Find box, enter Einstein Recommendation Builder, and then select **Einstein Recommendation Builder**. Or, on the Einstein Recommendation Builder tile in Setup Home, click **Get Started**.
6. If it’s your first time using Einstein Recommendation Builder, click **Get Started** on the splash page. Review and agree to terms if needed. Otherwise, skip to the next step.
7. In the Recommendations list view, locate the manage package, which displays with a special icon. It's status is Ready to Build. In the action menu next to the status, select **Build**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-custom_ai-264-0-0-production-enus/d1a5ffa9-d56a-41ba-abd6-bfea012e1196/images/icon_note.png)
    
    Note The managed package recommendation is in Pending status until it’s built. Building can take up to 24 hours. You’re notified when your recommendation is ready.
8. When the recommendation status is Ready for Review, select **View Scorecard** in the action menu.
9. [Review the scorecard](https://help.salesforce.com/s/articleView?id=sales.custom_ai_recommendation_review.htm&release=264.0.0&type=5 "After building your recommendation, you can review your recommendation's results in the Einstein Recommendation Builder scorecard. Check out big-picture metrics and get details on the Overview Page.") and decide if you want to enable your managed package recommendation.
10. To use your managed package recommendation, enable it from the scorecard or the action menu in the list view.