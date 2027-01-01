---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7e899114acf5aeaccfe2de007c9bb84fe05b70af0f4b08ea35ad8b23309c8b42
title: How Ad Server Information is Represented in Advertising Sales Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/media_ad_sales_management_configure_ad_server_representation.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management_configure_ad_server_representation.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fa8d36ef49eb16636630684ece95121baef8cf51ef8249f43299de44255669a2
description: Familiarize yourself with how your company's instance of an external ad server, such as Google Ad Manager, FreeWheel, or Triton, is represented in Advertising Sales Management, and how to map employees who have access to the ad server.
products:
  - Media
release: "264"
---
# How Ad Server Information is Represented in Advertising Sales Management

Familiarize yourself with how your company's instance of an external ad server, such as Google Ad Manager, FreeWheel, or Triton, is represented in Advertising Sales Management, and how to map employees who have access to the ad server.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Enterprise, Performance, and Unlimited editions with Media Cloud - Advanced</td></tr></tbody></table>

  
| Business Requirement | Example | Action |
| --- | --- | --- |
| A publisher uses an external ad server instance to delivery ads on their media properties. | Gotham Media serves ads on its media properties using an instance of the Advantage Serve. | Create an Ad Server record for the company's external ad server instance. |
| A publisher provides a restricted set of employees access to its external ad server instance. | Gotham Media provides media planners and sales reps of the company access to their instance of Advantage Serve. | Create Ad Server User records for each of the employees who have access to the external ad server. |