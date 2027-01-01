---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b6824d56e8991f6f25390f0fc5ded54e5db7dba4b517c283c2d25bae6d9f24ef
title: B2C Commerce Einstein Search Dictionaries
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_einstein_search_dict.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_einstein_search_dict.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9271b677547e55e8cdccfd3681248d04e042f63139dcfa7e92070805befd79e4
description: B2C Commerce Einstein Search Dictionaries analyze the searches on your site and recommend synonym lists for terms that shoppers search for but aren't in your dictionaries. You can share dictionary data with other merchants to improve the recommendations.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# B2C Commerce Einstein Search Dictionaries

B2C Commerce Einstein Search Dictionaries analyze the searches on your site and recommend synonym lists for terms that shoppers search for but aren't in your dictionaries. You can share dictionary data with other merchants to improve the recommendations.

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=commerce.comm_what_product.htm&language=en_US)

Einstein Search Dictionaries automatically detect relationships between search terms and recommend which synonym list to assign them to.

For example, perhaps a shopper searching for salmon shorts receives no results. Einstein Search Dictionaries can recommend adding salmon to the synonym list for pink and red to enhance results.

Einstein Search Dictionaries can also analyze data across the B2C Commerce platform to identify relationships between search terms. After this analysis, Einstein can recommend synonym lists for search terms.

Community Data pools your search dictionaries with other B2C Commerce merchants. This pool forms a unique source of data for generating search dictionary recommendations. Each merchant involved must consent to contribute to the shared database.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_note.png)

Note Einstein Search Dictionaries are enabled by default, using only your site's data. To set the primary location of your shoppers, see [Configure Catalog and Order Feeds for B2C Commerce Einstein Deployment](https://help.salesforce.com/s/articleView?id=cc.b2c_configure_einstein_deployment.htm&release=264.0.0&type=5 "Schedule catalog and order feeds on your production instance so B2C Commerce Einstein can train on your product and order data before you use its features.").

Decide whether to share dictionary data with other merchants, and then accept, decline, or edit the suggested synonyms.

#### See Also

- [Turn On B2C Commerce Einstein Search Recommendations](https://help.salesforce.com/s/articleView?id=cc.b2c_einstein_search_recommendations.htm&release=264.0.0&type=5 "Turn on B2C Commerce Einstein Search Recommendations in Search Preferences to give shoppers personalized, real-time type-ahead guidance.")
- [B2C Commerce Einstein Predictive Sort](https://help.salesforce.com/s/articleView?id=cc.b2c_einstein_predictive_sort.htm&release=264.0.0&type=5 "B2C Commerce Einstein Predictive Sort calculates each shopper's affinity for your products and uses it in a B2C Commerce sorting rule to order search results and the product display grid.")

## Share Search Dictionary Data with Other B2C Commerce Merchants

Opt in to Community Data so Einstein can use your search dictionary data to generate synonym recommendations for other B2C Commerce merchants who have also consented.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_note.png)

Note To accept this agreement, you consent to contributing your search dictionary data to a shared database for the purposes of providing recommendations to other merchants who have also consented to contributing to the shared database. Salesforce represents and warrants that it won’t disclose your search dictionary data to any other merchant in identifiable form. You further acknowledge that Salesforce can access your search dictionary data submitted to B2C Commerce for the purpose of training and improving the Einstein Search Dictionary and any other of our current and future similar or related features, products or services.

To contribute your search dictionary data to the shared database:

1. In Business Manager, click the App Launcher ![App Launcher](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/appLauncher.png), and then select **Administration** | **Global Preferences** | **Einstein Search Dictionaries Opt-In**.
2. Select **I accept these terms and conditions.**, and click **Save**.

## Manage B2C Commerce Einstein Search Dictionary Recommendations

Accept, decline, or edit the synonym recommendations that B2C Commerce Einstein Search Dictionaries make for your site.

1. In Business Manager, click the App Launcher ![App Launcher](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/appLauncher.png), and then select **Merchant Tools** | **site** | **Search** | **Search Dictionaries**. Select **Einstein Recommendations**.
2. To accept or decline a recommendation without editing it, click **Accept** or **Decline** on its row.
3. To edit a recommendation instead, click it in the **Einstein Recommendation** column.
    
    The Einstein Recommendations window opens.
4. Under **Add** or **Remove**, select a suggested term to include or exclude it.
5. To accept your changes, click **Accept**. To reject every suggestion in the window, click **Decline All**.