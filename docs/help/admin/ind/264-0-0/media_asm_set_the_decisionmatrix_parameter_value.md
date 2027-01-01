---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c8827770191802941513f2e9b5a26c0559bfe7524bf24646739d8d6b1236fa6f
title: Set the DecisionMatrix Parameter Value for Your Advertising Sales Management Default Pricing Plan
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/media_asm_set_the_decisionmatrix_parameter_value.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.media_asm_set_the_decisionmatrix_parameter_value.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e267489a25cb5a8c10acb0e808ac59c077bf49c1bf75afdf23781a1e1cc69ac4
description: Follow these steps to set the value of the DecisionMatrix Parameter in your Default Pricing Plan to false.
products:
  - Media
release: "264"
---
# Set the DecisionMatrix Parameter Value for Your Advertising Sales Management Default Pricing Plan

Follow these steps to set the value of the DecisionMatrix Parameter in your Default Pricing Plan to false.

![Managed Package Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/media_entertainment/images/media_package_icon.png) _This is an Advertising Sales Management on Managed Package feature. For Advertising Sales Management on Salesforce Platform, see [Advertising Sales Management on Salesforce Platform](https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management.htm&release=264.0.0&type=5 "Advertising Sales Management, built on the Salesforce Platform, let's publishing companies maximize their advertisement sales revenue by unifying their ad sales operations. Media planners and sales reps can easily plan, execute, and measure their media campaigns with prebuilt capabilities that are tailored to drive operational efficiencies and accelerate sales cycles.")._

1. Use the App Launcher, to navigate to the **Vlocity Product Console**.
2. Click the search icon next to **Pricing Plan** under the Pricing section.
3. Enter Default in the search bar, and click **Default Pricing Plan**.
4. In the left pane, click **Pricing Plan Steps**.
5. Click the edit icon corresponding to AdSalesAttributePricing.
6. In the Parameters field, edit the value of DecisionMatrix to false.