---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c42e48e233a9ca896e6424a23428ba538def9cb171a01281c4ce26d39b523066
title: Maximize Your Revenue by Recommending the Right Products to Customers
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_product_recommendation_predictions.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_product_recommendation_predictions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 614c257dff9c4d0f2f1b0990b1f756af721059647eaf565752055f6130366b08
description: Get predictions about recommended products that you can pitch to customers who are likely to buy the products in a certain period. Maximize your revenue by persuading the customers to buy the recommended products.
products:
  - Financial Services
release: "264"
---
# Maximize Your Revenue by Recommending the Right Products to Customers

Get predictions about recommended products that you can pitch to customers who are likely to buy the products in a certain period. Maximize your revenue by persuading the customers to buy the recommended products.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_important.png)

Important

Any product recommendations or other output information is not intended to provide specific financial or legal advice. A human being must make any final decision and take account of other factors beyond the product recommendations in making the final decision.

The Product Recommender machine learning model uses several variables to generate predictions, including potentially sensitive personal information such as age and marital status. You can remove or adjust the use of these variables. For more information, see [Explain, Predict, and Take Action with Einstein Discovery](https://help.salesforce.com/s/articleView?id=analytics.bi_edd.htm&type=5&language=en_US).

- **[Enable CRM Analytics and Assign Permission Sets to Recommend Right Products to Customers](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_product_recommendation_predictions_enable_crm_analytics_and_assign_permissions.htm&release=264.0.0&type=5)**  
    Enable CRM Analytics, assign the required permission sets to your admins, users, and Analytics Cloud Integration users.
- **[Sync Local Data to Recommend Right Products with Revenue Inteligence](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_product_recommendation_predictions_sync_your_local_data.htm&release=264.0.0&type=5)**  
    The machine learning model requires features from some Salesforce objects in Financial Services Cloud.
- **[Create an App to Recommend Products with Clustering Transformation](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_product_recommendation_predictions_basic_app.htm&release=264.0.0&type=5)**  
    Use the Basic AI for Product Recommendations template to create a custom app that has fields and data that you want to use for developing your prediction model. This template uses clustering transformation and doesn’t require snapshot data in Salesforce. It also creates account and financial account snapshot datasets.
- **[Create an App to Recommend Products with Snapshot Data](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_product_recommendation_predictions_apps.htm&release=264.0.0&type=5)**  
    Use the Advanced AI for Product Recommendations template to create a custom app that has fields and data that you want to use for developing your prediction model. This uses existing snapshot data in Salesforce.