---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 98449a1f12fba1fe9845b6c15846bcd800d51c04c4de4a308cf3446896b42433
title: Build a Data 360 Report Based on Your Custom Tags
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/wallet_custom_tags_dcr.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.wallet_custom_tags_dcr.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a780c9beb7905246dbd31637f3e51c83bd803aa5f0d996331281ef59361f8761
description: After you have your tags defined and have assigned them to resources, you’re ready to build a report. For example, if you create a tag group called Department and assign the tag Marketing to a data stream, a new calculated field called Department is created in the extended semantic data model (SDM). You can then start building reports using this field, such as to see consumption by Department.
products:
  - Cross Cloud
  - Data 360
release: "264"
---
# Build a Data 360 Report Based on Your Custom Tags

After you have your tags defined and have assigned them to resources, you’re ready to build a report. For example, if you create a tag group called Department and assign the tag Marketing to a data stream, a new calculated field called Department is created in the extended semantic data model (SDM). You can then start building reports using this field, such as to see consumption by Department.

Before you begin, install the [Consumption Tagging app](https://help.salesforce.com/s/articleView?id=xcloud.wallet_consumption_tagging_app_install.htm&release=264.0.0&type=5 "The Consumption Tagging app contains the required metadata and objects (data lake objects and semantic data models) for consumption tags and the Tableau Next assets for the Consumption Analytics dashboard. This Tableau Next dashboard uses billing data and standard consumption tags to provide you with granular insights, interactive visualizations, and usage forecasts."), which contains the required SDM.

Remember to wait at least 24 hours from the moment you tagged a resource for the automatic system to start tagging the usage events for that resource. Be sure that you have the appropriate license to create Data 360 or Tableau Next reports, and the appropriate permissions. See Salesforce Help: [Digital Wallet Permissions](https://help.salesforce.com/s/articleView?id=xcloud.wallet_permissions.htm&release=264.0.0&type=5 "To access Digital Wallet and its features, users require a combination of user permissions, permission sets, and licenses. To access Digital Wallet, you must have a Data 360 license and not a Customer Data Platform (CDP) license.") for details.

As an example, this report shows consumption by Department.

1. In Data 360, select **Reports**.
2. Click **New Report**, then select **Semantic Data Models** as the category.
3. Select Consumption Insights Extended Semantic Model, then click **Start Report**.
4. Under Columns, select **Units Consumed**, which indicates the number of credits consumed.
    
    ![Units Consumed is a value listed under the Consumption Insights data model object (DMO).](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-wallet-264-0-0-production-enus/17e67b17-a5f2-44b3-9fbc-8d912a74896c/wallet/images/wallet-ct-dcr-units-consumed.png)
5. For Group Rows, select a tag group, which is under Calculated Dimensions.
    
    In this example, we’re selecting the tag group, **Department**.
    
    ![Department is value listed under Calculated Dimensions.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-wallet-264-0-0-production-enus/17e67b17-a5f2-44b3-9fbc-8d912a74896c/wallet/images/wallet-ct-dcr-department.png)
    
    And just like that, you created a report that shows consumption by Department. You can follow the same process for any of your tag groups.
6. Click **Add Chart** to see your department data visualized into a bar chart.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-wallet-264-0-0-production-enus/17e67b17-a5f2-44b3-9fbc-8d912a74896c/images/icon_example.png)

Example Example Reports

Consumption by Cost Center – Cost Center is a custom tag, and in this report, you can see consumption for all cost centers and which resources they used.

![An example report that uses a bar graph to show units consumed per cost center.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-wallet-264-0-0-production-enus/17e67b17-a5f2-44b3-9fbc-8d912a74896c/wallet/images/wallet-ct-dcr-by-cost-center.png)

Consumption by Region – Region is a custom tag, and in this report, you can see consumption for each region and which usage types the region used.

![An example report that uses a bar graph to show units consumed per region.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-wallet-264-0-0-production-enus/17e67b17-a5f2-44b3-9fbc-8d912a74896c/wallet/images/wallet-ct-dcr-by-region.png)