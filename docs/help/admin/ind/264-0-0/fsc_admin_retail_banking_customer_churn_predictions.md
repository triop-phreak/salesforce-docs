---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 463128a3259cceabea0b033af6736424a020f677719de2fac8a5f2778f71218b
title: Churn Prediction for Retail Banking Customers
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_retail_banking_customer_churn_predictions.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_retail_banking_customer_churn_predictions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 50872303840434f003c92c3ceaf144a812258655611f42824c3222b1040b3e2b
description: Get predictions about Retail Management customers who are likely to churn and reduce their likelihood to churn by analyzing their churn scores. Churn predictions are based on data from customers’ accounts. You can also include Feedback Management and Sentiment Insights features from contacts associated with your customers' accounts.
products:
  - Financial Services
release: "264"
---
# Churn Prediction for Retail Banking Customers

Get predictions about Retail Management customers who are likely to churn and reduce their likelihood to churn by analyzing their churn scores. Churn predictions are based on data from customers’ accounts. You can also include Feedback Management and Sentiment Insights features from contacts associated with your customers' accounts.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_important.png)

Important The Churn Risk machine learning model uses several variables to generate predictions, including potentially sensitive personal information such as age and marital status. You can remove or adjust the use of these variables. For more information, see [Explain, Predict, and Take Action with Einstein Discovery](https://help.salesforce.com/s/articleView?id=analytics.bi_edd.htm&type=5&language=en_US).

- **[Enable CRM Analytics and Assign Permission Sets to Churn Predictions for Retail Banking Customers](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_retail_banking_customer_churn_predictions_enable_crm_analytics_and_assign_permissions.htm&release=264.0.0&type=5)**  
    Enable CRM Analytics, assign the required permission sets to your admins, users, and Analytics Cloud Integration users.
- **[Data Requirements to Predict Retail Banking Customer Churn](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_retail_banking_customer_churn_predictions_sync_local_data.htm&release=264.0.0&type=5)**  
    The machine learning model requires features from some Salesforce objects and datasets.
- **[Feedback Management and Sentiment Insight Features for Retail Banking](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_retail_bankiing_customer_churn_fm_si.htm&release=264.0.0&type=5)**  
    To get customer churn predictions, you can optionally include Feedback Management and Sentiment Insights features for contacts associated with your customer’s accounts.
- **[Retail Banking Customer Churn Predictions](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_retail_banking_get_churn_predictions.htm&release=264.0.0&type=5)**  
    Get predictions about Retail Banking customers who are likely to churn by creating an app using the Customer Churn Risk for Retail Banking template.