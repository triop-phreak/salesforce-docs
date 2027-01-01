---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e059e93e9a97a02d515e696d8d13b6f28cad5d5423d4325623f90138cea32aa4
title: Package Your Predictions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/custom_ai_prediction_builder_build_managed_packages.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.custom_ai_prediction_builder_build_managed_packages.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9e858e54f8761aa1f34feacfad08378d3a413ea29344002270da68b620713721
description: After building custom predictions using Einstein Prediction Builder, you can add one or more of your predictions to a managed package to reuse them in other orgs.
products:
  - Sales Cloud
  - Sales Enablement
release: "264"
---
# Package Your Predictions

After building custom predictions using Einstein Prediction Builder, you can add one or more of your predictions to a managed package to reuse them in other orgs.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Developer</strong> Edition.</td></tr></tbody></table>

1. Log in to a Developer Edition org that has Einstein Prediction Builder enabled.
2. Use Einstein Prediction Builder to build one or more predictions.
3. From Setup, enter package in the Quick Find box. Then, select **Package Manager.**
4. Next to Developer Settings, click **Edit**.
    
    ![Package Developer Settings](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-custom_ai-264-0-0-production-enus/d1a5ffa9-d56a-41ba-abd6-bfea012e1196/custom_ai/images/einstein_prediction_builder_package_namespace.png)
5. On the Change Developer Settings page, click **Continue**.
6. In the Namespace Prefix field, enter a unique name to identify your package so it's different from other developers' packages.
7. Click **Review My Selections**.
8. Click **Save**.
9. Next to Packages, click **New**.
    
    ![Create a managed package](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-custom_ai-264-0-0-production-enus/d1a5ffa9-d56a-41ba-abd6-bfea012e1196/custom_ai/images/einstein_prediction_builder_package_create.png)
10. Give your managed package a relevant name that describes what subscribers can do with it. For example, Predict Loyalty Membership. After installation, your managed package displays in Einstein Prediction Builder list view using the name you define here.
11. To provide some details about the package, enter a description.
12. Select **Managed** and **OK** to confirm.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-custom_ai-264-0-0-production-enus/d1a5ffa9-d56a-41ba-abd6-bfea012e1196/images/icon_note.png)
    
    Note Predictions are packageable only in managed packages.
13. Click **Save**. You just created a wrapper for your package and it doesn't contain anything yet.
14. The package is now listed in Package Manager. Click the name of the package.
15. On the Components tab, click **Add**.
16. From the Component Type menu, select **AI Application**.
    
    ![Add component to package](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-custom_ai-264-0-0-production-enus/d1a5ffa9-d56a-41ba-abd6-bfea012e1196/custom_ai/images/einstein_prediction_builder_package_add_prediction.png)
17. Select the prediction(s) you want to add to your package, and click **Add to Package**. The Components tab now lists the prediction(s) you just added and related components are automatically added.
18. At the top of the page, click **Upload**.
19. To differentiate the package from future versions, enter a version name. For example, enter something time-based such as Summer 2021.
20. Enter a version number or leave the prefilled value.
21. Select **Managed - Released** so that you get a URL for deployment.
22. If you want, you can do additional settings such as password-protection and package requirements.
23. Click **Upload**, then **OK** to confirm.
24. In the Version Detail section, copy the installation URL and paste it somewhere to save for later. You also get an email with this URL.
    
    ![Installation URL](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-custom_ai-264-0-0-production-enus/d1a5ffa9-d56a-41ba-abd6-bfea012e1196/custom_ai/images/einstein_prediction_builder_package_url.png)

#### See Also

- [Build Your Prediction](https://help.salesforce.com/s/articleView?id=sales.custom_ai_prediction_builder_create_guided_setup.htm&release=264.0.0&type=5 "With Einstein Prediction Builder, make custom predictions about what happens next in your business without writing any code. After you decide what you want to predict, the field you want to predict values for, and what object contains that field, you’re ready to build.")