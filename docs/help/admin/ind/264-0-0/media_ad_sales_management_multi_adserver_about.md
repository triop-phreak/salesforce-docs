---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7824aaaadb5366abbef771037d7ed3dde556ccfd6c49a5ed46c06743eb2f0340
title: Multi-Ad Server Support for Check Availability
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/media_ad_sales_management_multi_adserver_about.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management_multi_adserver_about.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cbd3faa5e1fd1a81a23e8068fe80cdc44ce87b048d200dec7359960209293969
description: Advertising Sales Management supports integration with multiple ad servers for the check availability feature. Use this feature to route availability checks to different ad servers based on the media plan line item's ad server record.
products:
  - Media
release: "264"
---
# Multi-Ad Server Support for Check Availability

Advertising Sales Management supports integration with multiple ad servers for the check availability feature. Use this feature to route availability checks to different ad servers based on the media plan line item's ad server record.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Enterprise, Performance, and Unlimited editions with Media Cloud- Advanced</td></tr></tbody></table>

To support multiple ad servers, Salesforce reads external callout details from the ad server record instead of the standard integration definition. This setup gives each ad server its own connection configuration.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/images/icon_important.png)

Important Multi-ad server support is available only for check availability. Order-related integrations continue to use the standard integration definition AdServerIntegrationForAdSalesManagement.

- **[Considerations for Using Multi-Ad Server Support for Check Availability](https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management_multi_adserver_considerations.htm&release=264.0.0&type=5)**  
    Use a multi-ad server configuration when your organization integrates with more than one ad server for checking inventory availability. If you use only a single ad server, continue to use the standard integration definition AdServerIntegrationForAdSalesManagement to configure external callout details.
- **[Configure Multi-Ad Server Support for Check Availability](https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management_multi_adserver_configure.htm&release=264.0.0&type=5)**  
    Set up your Ad Server records to route check availability requests to different ad servers.