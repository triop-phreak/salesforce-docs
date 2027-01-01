---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1f563146b213bd34ae6c49f43d0e280536df769afc8dba61d327de388e4b97ae
title: Access and View the Consumption Analytics Dashboard
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/wallet_consumption_analytics_access.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.wallet_consumption_analytics_access.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 44f0130a9cf452caad3bd051d76ad74a0c56749bcd7f721bc8d1edb44cd0293c
description: After you install the Consumption Tagging app, you can access Consumption Analytics in Digital Wallet.
products:
  - Cross Cloud
  - Data 360
release: "264"
---
# Access and View the Consumption Analytics Dashboard

After you install the Consumption Tagging app, you can access Consumption Analytics in Digital Wallet.

Before you proceed, make sure that you have access to Digital Wallet, and the required permissions to view the dashboard and its underlying data. See Salesforce Help: [Digital Wallet Permissions](https://help.salesforce.com/s/articleView?id=xcloud.wallet_permissions.htm&release=264.0.0&type=5 "To access Digital Wallet and its features, users require a combination of user permissions, permission sets, and licenses. To access Digital Wallet, you must have a Data 360 license and not a Customer Data Platform (CDP) license.") for details.

You access the dashboard from the Digital Wallet app. From App Launcher, find and select **Digital Wallet**, then select Consumption Analytics.

The dashboard has two sections:

- [Consumption Overview](https://help.salesforce.com/s/articleView?id=xcloud.wallet_consumption_analytics_overview_tab.htm&release=264.0.0&type=5 "The Consumption Analytics dashboard’s Consumption Overview section contains a metric and visualizations that give you a high-level overview of what’s driving consumption. This information includes total credits consumed, daily credits consumed by consumption card, sources and usage types that use the most consumption, as well as a consumption forecast by consumption card.") contains visualizations that provide a high-level look at what’s driving consumption and forecasting.
- [Consumption Explorer](https://help.salesforce.com/s/articleView?id=xcloud.wallet_consumption_analytics_explorer_tab.htm&release=264.0.0&type=5 "The Consumption Analytics dashboard’s Consumption Explorer section contains visualizations that drill down deeper to show consumption based on a specific dimension, such as agent, agent action, or Data 360 source.") contains visualizations that provide deeper insights into product-specific dimensions. These dimensions include agents, agent actions, or Data Cloud sources, and forecasting for agents, if applicable.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-wallet-264-0-0-production-enus/17e67b17-a5f2-44b3-9fbc-8d912a74896c/images/icon_note.png)

Note If a forecast report indicates “we couldn’t display this content," it’s likely due to insufficient historical data based on the selected segment. After you have 3 months of historic usage data, Tableau Next can render the forecast.

## Refine Results with Dashboard Filters

At the top of the dashboard are Filter By options that refine the results for the included metric and visualizations. By default, the dashboard shows all results for the filter options. Some of the filters also include the ability to use an operator to find and narrow down your choices.

- Consumption Period: allows you to look back at a specific time period.
- Org or Tenant ID: allows you view per sandbox org, companion org, and Marketing Cloud tenant, if applicable.
- Environment Type: breaks down the data by production org, sandbox, or both.
- Consumption Card: allows you filter per entitlement you’ve purchased.
- Usage Type: metrics-defined resources offered by consumption-based products.

This dashboard shows only usage for entitlements that use the SUM aggregation type. The MAX aggregation isn’t supported and is excluded. For example, if you select “Data Cloud Storage Card” or “Data Cloud Real-time Profile” in the Consumption Cards filter, you won’t see any data on the dashboard visualizations.

## Explore the Interactive Features of the Reports

Except for the Total Consumption Over Time report, the reports are interactive, which means you can:

- Hover over a specific spot in the bar chart to pop up details such as card name, event date, and credits consumed.
- Click a specific segment on the bar chat to see all reports reflect consumption data specific to that segment.
- From the reports dropdown menu, select Explore to view a larger version of the bar chart.

When you click an element in a visualization, the other visualizations on the dashboard attempt to render data based on the selected segment. Sometimes, you see “no results to show” because the selected segment doesn’t have any data to show in the other visualization. For example, if the selected segment doesn’t contain any data services credits.

## Customize a Tableau Next Dashboard

Because this Consumption Analytics dashboard is prebuilt as a Digital Wallet feature for all customers, you can’t edit it or open the edit page to see the setup of the visualization. If you have the proper license and permissions, you can clone a visualization to make a copy of it, then view the setup and modify as needed. Customizing a visualization by cloning it doesn’t incur any costs, as long as it’s based on the Digital Wallet data objects.

If we modify the dashboard, your cloned versions don't get the updates. In this case, you can re-clone the updated dashboard to get the latest changes, then re-create any modifications.

- **[Consumption Analytics Consumption Overview](https://help.salesforce.com/s/articleView?id=xcloud.wallet_consumption_analytics_overview_tab.htm&release=264.0.0&type=5)**  
    The Consumption Analytics dashboard’s Consumption Overview section contains a metric and visualizations that give you a high-level overview of what’s driving consumption. This information includes total credits consumed, daily credits consumed by consumption card, sources and usage types that use the most consumption, as well as a consumption forecast by consumption card.
- **[Consumption Analytics Consumption Explorer](https://help.salesforce.com/s/articleView?id=xcloud.wallet_consumption_analytics_explorer_tab.htm&release=264.0.0&type=5)**  
    The Consumption Analytics dashboard’s Consumption Explorer section contains visualizations that drill down deeper to show consumption based on a specific dimension, such as agent, agent action, or Data 360 source.

#### See Also

- [Digital Wallet Permissions](https://help.salesforce.com/s/articleView?id=xcloud.wallet_permissions.htm&release=264.0.0&type=5 "To access Digital Wallet and its features, users require a combination of user permissions, permission sets, and licenses. To access Digital Wallet, you must have a Data 360 license and not a Customer Data Platform (CDP) license.")
- [_Salesforce Help_: Tableau Next Permission Sets and Licenses](https://help.salesforce.com/s/articleView?id=analytics.tua_admin_permsets_licenses.htm&language=en_US)
- [_Salesforce Help_: Create Visualizations and Dashboards in Tableau Next](https://help.salesforce.com/s/articleView?id=analytics.tua_create.htm&language=en_US)
- [_Salesforce Help_: Simplify Dashboard Management](https://help.salesforce.com/s/articleView?id=analytics.tua_create_dashboard_manage.htm&language=en_US)