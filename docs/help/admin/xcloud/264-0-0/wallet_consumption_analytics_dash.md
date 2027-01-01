---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9a48d99efac44ab382e61b80f899fb7022c8afa8c95c4d45816d744c45579306
title: Consumption Analytics Dashboard (Tableau Next)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/wallet_consumption_analytics_dash.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.wallet_consumption_analytics_dash.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8777b518d5f2c2572ea59a020cd33a86e2e286291741e5b2616b7b63d3a33542
description: The Consumption Analytics dashboard, powered by Tableau Next, provides deeper and actionable usage insights. It enables you to drill down to granular analysis for standard consumption tags, for example, flex credits usage per agent or action, and Data 360 consumption by resource.
products:
  - Cross Cloud
  - Data 360
release: "264"
---
# Consumption Analytics Dashboard (Tableau Next)

The Consumption Analytics dashboard, powered by Tableau Next, provides deeper and actionable usage insights. It enables you to drill down to granular analysis for standard consumption tags, for example, flex credits usage per agent or action, and Data 360 consumption by resource.

Visualizations are interactive, where you can instantly transform your view with a click, allowing you to seamlessly delve deeper and pivot to reveal the underlying details. Furthermore, you can optimize business planning with consumption forecasting, due to the Tableau Next out-of-the-box prediction capabilities.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-wallet-264-0-0-production-enus/17e67b17-a5f2-44b3-9fbc-8d912a74896c/images/icon_note.png)

Note Digital Wallet includes 10 free Tableau Next Limited Consumer licenses per org for your users, which provides read-only access to this dashboard. It’s possible that you have more licenses from other products you’ve purchased. Contact your Account Executive if you require additional licenses.

And best of all, you don’t incur any costs when viewing this dashboard or querying the data associated with it, or creating your own custom dashboards and visualizations based on the underlying Digital Wallet data objects:

- TenantEnrichedUsageEvent data lake object (DLO)
- Consumption Insights data model object (DMO)
- Consumption Insights Semantic Model (SDM)
- Consumption Insights Extended Semantic Model (SDM)

Before you begin, you must install the Consumption Tagging app, which provides the metadata, objects, and Tableau Next workspace and assets required to view the dashboard. It's also important to understand the permissions required to install the app and to allow users to view the dashboard and access its underlying data.

- Salesforce Help: [Digital Wallet Permissions](https://help.salesforce.com/s/articleView?id=xcloud.wallet_permissions.htm&release=264.0.0&type=5 "To access Digital Wallet and its features, users require a combination of user permissions, permission sets, and licenses. To access Digital Wallet, you must have a Data 360 license and not a Customer Data Platform (CDP) license.")
- Salesforce Help: [Data 360 Standard Permission Sets](https://help.salesforce.com/s/articleView?id=data.c360_a_userpermissions.htm&language=en_US)
- Salesforce Help: [Tableau Next Permission Sets and Licenses](https://help.salesforce.com/s/articleView?id=analytics.tua_admin_permsets_licenses.htm&language=en_US)

Here are the high-level steps to install and view the dashboard.

1. [Install the Consumption Tagging app](https://help.salesforce.com/s/articleView?id=xcloud.wallet_consumption_tagging_app_install.htm&release=264.0.0&type=5 "The Consumption Tagging app contains the required metadata and objects (data lake objects and semantic data models) for consumption tags and the Tableau Next assets for the Consumption Analytics dashboard. This Tableau Next dashboard uses billing data and standard consumption tags to provide you with granular insights, interactive visualizations, and usage forecasts.").
2. Assign non-admin users the appropriate Tableau Next license and [permissions](https://help.salesforce.com/s/articleView?id=xcloud.wallet_permissions.htm&release=264.0.0&type=5 "To access Digital Wallet and its features, users require a combination of user permissions, permission sets, and licenses. To access Digital Wallet, you must have a Data 360 license and not a Customer Data Platform (CDP) license.") to view or manage the dashboard and consumption data.
3. From the Digital Wallet app, select Consumption Analytics to [access the Consumption Analytics dashboard](https://help.salesforce.com/s/articleView?id=xcloud.wallet_consumption_analytics_access.htm&release=264.0.0&type=5 "After you install the Consumption Tagging app, you can access Consumption Analytics in Digital Wallet.").

- **[Install the Consumption Tagging App](https://help.salesforce.com/s/articleView?id=xcloud.wallet_consumption_tagging_app_install.htm&release=264.0.0&type=5)**  
    The Consumption Tagging app contains the required metadata and objects (data lake objects and semantic data models) for consumption tags and the Tableau Next assets for the Consumption Analytics dashboard. This Tableau Next dashboard uses billing data and standard consumption tags to provide you with granular insights, interactive visualizations, and usage forecasts.
- **[Access and View the Consumption Analytics Dashboard](https://help.salesforce.com/s/articleView?id=xcloud.wallet_consumption_analytics_access.htm&release=264.0.0&type=5)**  
    After you install the Consumption Tagging app, you can access Consumption Analytics in Digital Wallet.