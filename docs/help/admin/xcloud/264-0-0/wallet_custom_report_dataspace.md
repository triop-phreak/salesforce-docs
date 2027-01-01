---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3e37c3d2e024ed49605667ea637b79c8a68209525b80101ab3b715c60eca438a
title: Create a Report or Visualization on Usage by Data Space
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/wallet_custom_report_dataspace.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.wallet_custom_report_dataspace.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 282853fbe823efc899e756d5054f94f1f0f114fcc81ef269e0d1c868d87aa85a
description: If you use multiple data spaces, you can build a Data 360 report or Tableau Next visualization that breaks down consumption by data space. Data is often partitioned by region, business unit, geography, or security requirements. Select a method based on the reporting tool that you want to use and the underlying data objects available to you.
products:
  - Cross Cloud
  - Data 360
release: "264"
---
# Create a Report or Visualization on Usage by Data Space

If you use multiple data spaces, you can build a Data 360 report or Tableau Next visualization that breaks down consumption by data space. Data is often partitioned by region, business unit, geography, or security requirements. Select a method based on the reporting tool that you want to use and the underlying data objects available to you.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-wallet-264-0-0-production-enus/17e67b17-a5f2-44b3-9fbc-8d912a74896c/images/icon_note.png)

Note Data space attribution is only available for usage types related to data space aware features. See Salesforce Help: [Data Space References in Standard Consumption Tags](https://help.salesforce.com/s/articleView?id=data.c360_a_data_usage_data_space_attribution.htm&language=en_US) for usage types that can be grouped and filtered by data space.

Digital Wallet supports two ways to break down consumption by data space, depending on which underlying data objects you use.

- Create a calculated field on the Additional Info attribute in the Consumption Insights Extended semantic data model (SDM). This method requires the Consumption Tagging app and doesn't consume Data 360 service credits. Use this calculated field to build either a Data 360 report or a Tableau Next visualization.
- Join the TenantEnrichedUsageEvent and TenantUsageAttrDetail data lake objects (DLOs) on the Tenant Usage Billing Event ID field, then group your report by the Data Space API field. Use this method if you're reporting directly on Data 360 without the semantic data model.

## Select a Method

- [Create a Report on Usage by Data Space Using Our DMO](https://help.salesforce.com/s/articleView?id=xcloud.wallet_custom_report_dcr_dataspace.htm&release=264.0.0&type=5 "Build a Data 360 report that breaks down consumption by data space by using the Additional Info data space attribute. If you use multiple data spaces, you can create reports to see granular consumption data based on how you partitioned that data. Data is often partitioned by region, business unit, geography, or security requirements. This method shows you how to create a calculated field from the Consumption Insights Extended data model object (DMO). You don’t incur any costs to use this method."): Build a Data 360 report by using the calculated-field method.
- [Create a Report on Usage by Data Space Using Our DLOs](https://help.salesforce.com/s/articleView?id=xcloud.wallet_custom_report_dcr_dataspace_join.htm&release=264.0.0&type=5 "Build a Data 360 report that breaks down consumption by data space by joining the TenantEnrichedUsageEvent and TenantUsageAttrDetail data lake objects (DLOs)."): Build a Data 360 report by joining two Digital Wallet DLOs.
- [Create a Tableau Next Viz on Usage by Data Space](https://help.salesforce.com/s/articleView?id=xcloud.wallet_custom_report_tabnext_dataspace.htm&release=264.0.0&type=5 "Build a Tableau Next report that breaks down consumption by data space by using the Additional Info data space attribute. If you use multiple data spaces, you can create reports to see granular consumption data based on how you partitioned that data. Data is often partitioned by region, business unit, geography, or security requirements."): Build a Tableau Next visualization by using the calculated-field method.

## Make Sure You Have the Required Permissions

What permissions you need depend on which method you plan to use.

- For the required permissions to access Digital Wallet, access Data 360 objects, and install the Consumption Tagging app, see [Digital Wallet Permissions](https://help.salesforce.com/s/articleView?id=xcloud.wallet_permissions.htm&release=264.0.0&type=5 "To access Digital Wallet and its features, users require a combination of user permissions, permission sets, and licenses. To access Digital Wallet, you must have a Data 360 license and not a Customer Data Platform (CDP) license.").
- For information on permission required to create a Tableau Next visualization, see Salesforce Help: [Tableau Next Permission Sets and Licenses](https://help.salesforce.com/s/articleView?id=analytics.tua_admin_permsets_licenses.htm&language=en_US).