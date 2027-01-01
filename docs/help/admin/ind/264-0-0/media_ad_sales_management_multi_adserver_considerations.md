---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ef8a7e86e0bcdd9486ef5c8051fe7921bbccd01ed192be6c80fedae2f1e04413
title: Considerations for Using Multi-Ad Server Support for Check Availability
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/media_ad_sales_management_multi_adserver_considerations.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management_multi_adserver_considerations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 011e4bf971dcf14453afb69ad96f429fa46035d103e025cf6cdcbedb56987f2f
description: Use a multi-ad server configuration when your organization integrates with more than one ad server for checking inventory availability. If you use only a single ad server, continue to use the standard integration definition AdServerIntegrationForAdSalesManagement to configure external callout details.
products:
  - Media
release: "264"
---
# Considerations for Using Multi-Ad Server Support for Check Availability

Use a multi-ad server configuration when your organization integrates with more than one ad server for checking inventory availability. If you use only a single ad server, continue to use the standard integration definition AdServerIntegrationForAdSalesManagement to configure external callout details.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Enterprise, Performance, and Unlimited editions with Media Cloud- Advanced</td></tr></tbody></table>

For both check availability and order integrations, the system first reads callout details from integration definition attributes. Specifically to check availability, Salesforce then checks whether the NamedCredentialReference and AdServerProperties fields on the ad server record contain values. If both fields contain values, the system uses those values to support the multi-ad server feature. Select the ad space specifications for the ad server for each line item. This configuration makes sure that Salesforce applies the correct ad server context when checking availability.

To support targeting values across multiple ad servers, create multiple records in the AdTargetSegmentValue object with different ServerIdentifier values for each ad server. Here's an example where you configure Sports Enthusiasts across two ad servers:

| Name | Target Category Segments | Server Identifier |
| --- | --- | --- |
| Sports Enthusiasts - Google Ad Manager | AudienceSegment | 458\*\*\*\*\*\*\* |
| Sports Enthusiasts - FreeWheel | AudienceSegment | 679\*\*\*\*\*\*\* |

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/images/icon_note.png)

Note Include an ad server identifier in the Name field when creating targeting admin data in AdTargetSegmentValue. Your users can distinguish between ad servers in the targeting configuration window. For embedded targeting, configure ad server-specific targeting values for ad server-specific products in the AdProductDefaultTargetValue object.

The AdTargetSegmentValue object doesn’t contain ad server information. No system validation exists to verify that a targeting value matches the intended ad server. Verify how duplicate targeting values for multiple ad servers render on the user interface, specifically for geo targeting.