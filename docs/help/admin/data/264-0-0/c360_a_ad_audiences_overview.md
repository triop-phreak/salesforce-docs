---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 387ba1af958063153a20c2cd1cc197367b94866ca73a1264dbb641eaf5b98ba8
title: Advertise with Data 360
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_ad_audiences_overview.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_ad_audiences_overview.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8cf87bd37d23fb2b1805d4f39ddb9a33f8e1013c703e8b3b255467e368155257
description: Use Data 360 to implement advertising strategies with first-party data. Establish a reliable source of truth in Data 360, and connect with external advertising platforms to deliver highly targeted, personalized experiences across every channel.
products:
  - Data 360
release: "264"
---
# Advertise with Data 360

Use Data 360 to implement advertising strategies with first-party data. Establish a reliable source of truth in Data 360, and connect with external advertising platforms to deliver highly targeted, personalized experiences across every channel.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>All Editions</strong> supported by Data 360. See <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_dc_editions.htm&amp;language=en_US&amp;type=5l" target="_blank">Data 360 edition availability</a>.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with add-on license: <strong>Ad Audiences</strong></td></tr></tbody></table>

Data 360 supports integrations with advertising platforms, such as Google and Meta. Advertising on these platforms requires the Ad Audiences license. Use this license to activate your segments and DMOs to advertising platforms, and receive insights from your activations.

You can also advertise on AppExchange advertising partner platforms. To activate your audience segments to Data 360[AppExchange partners](https://agentexchange.salesforce.com/collections/data-360), you need only a Data Cloud License. Follow the steps in [Create an Activation for an External Platform](https://help.salesforce.com/s/articleView?id=data.c360_a_create_external_activation_platform_activations.htm&type=5&language=en_US) to create AppExchange activations.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/images/icon_note.png)

Note Each active Ad Audiences activation consumes one entitlement from your Ad Audiences license. The number of possible activations is limited to the number of entitlements that you’ve purchased. If you reach your entitlement limit, delete an active Ad Audiences activation or purchase more entitlements. Deleting other activation types doesn’t free an Ad Audiences entitlement.

- **[Segment Activations to Ad Audiences Partner Platforms](https://help.salesforce.com/s/articleView?id=data.c360_a_ad_audiences_segment_activations.htm&release=264.0.0&type=5)**  
    Activate audience segments to Ad Audiences partner platforms for targeting advertising campaigns to known customers.
- **[Create Activations to Ad Audiences Partner Platforms](https://help.salesforce.com/s/articleView?id=data.c360_a_ad_audiences_create_activations.htm&release=264.0.0&type=5)**  
    Activate your audience segments and company lists to advertising platforms.
- **[Conversion API (CAPI) Activations to Ad Audiences Partner Platforms](https://help.salesforce.com/s/articleView?id=data.c360_a_ad_audiences_capi_activations.htm&release=264.0.0&type=5)**  
    Conversion API (CAPI) activation targets send online and offline conversion events from a data model object (DMO) to supported advertising platforms. CAPI uses streaming DMO activation instead of audience segment activation.
- **[Audience Insights from Ad Audiences Partner Platforms](https://help.salesforce.com/s/articleView?id=data.c360_a_ad_audiences_insights.htm&release=264.0.0&type=5)**  
    Capture detailed customer insights from external platforms in Data 360. This capability provides demographic data and affinity groups based on activated segments. The insights are stored in the Insights DMO, which also tracks audience match count and updates every 48 hours.
- **[Audience Match Count for Advertising Activations](https://help.salesforce.com/s/articleView?id=data.c360_a_audience_insights_match_count.htm&release=264.0.0&type=5)**  
    Match Count is the approximate number of users from your audience segments who have been successfully matched on an external advertising partner platform (like Facebook, Google Ads, or TikTok). Monitor the match count of your segment list activations to understand the reach and size of the audience you are activating.
- **[Identity Boost for Ad Audiences Partners](https://help.salesforce.com/s/articleView?id=data.c360_a_ad_audiences_identity_boost.htm&release=264.0.0&type=5)**  
    Expand the addressable audience for your ad campaigns by enriching your first-party data with contact points from a certified identity provider. Identity Boost fills the coverage gaps in your first-party data so that you can reach more of your audiences in Ad Audiences partner activations.
- **[Named Credential Authentication for Ad Audiences Activation Targets](https://help.salesforce.com/s/articleView?id=data.c360_a_ad_audiences_named_credential.htm&release=264.0.0&type=5)**  
    Use a named credential to create activation targets manually or programmatically through a single authenticated connection to an Ad Audiences partner platform.

#### See Also

- [_Trailhead_: Advertising with Data 360](https://trailhead.salesforce.com/content/learn/modules/advertising-with-data-cloud)