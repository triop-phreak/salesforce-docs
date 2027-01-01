---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: aee65d46d4cda3e3a01c6534bf5df97e6424fcfde7ad8bc725d5a23c9ef9bd55
title: Conversion API (CAPI) Activations to Ad Audiences Partner Platforms
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_ad_audiences_capi_activations.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_ad_audiences_capi_activations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fea527f6c52f2aa08768585a1c989c2117dfe75ae7229a0c6c38374f7a85f8d9
description: Conversion API (CAPI) activation targets send online and offline conversion events from a data model object (DMO) to supported advertising platforms. CAPI uses streaming DMO activation instead of audience segment activation.
products:
  - Data 360
release: "264"
---
# Conversion API (CAPI) Activations to Ad Audiences Partner Platforms

Conversion API (CAPI) activation targets send online and offline conversion events from a data model object (DMO) to supported advertising platforms. CAPI uses streaming DMO activation instead of audience segment activation.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>All Editions</strong> supported by Data 360. See <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_dc_editions.htm&amp;language=en_US&amp;type=5l" target="_blank">Data 360 edition availability</a>.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with add-on license: <strong>Ad Audiences</strong></td></tr></tbody></table>

## Supported CAPI Targets

The Ad Audience license supports these CAPI activation targets. To create a CAPI activation target, see [Create an External Platform Activation Target](https://help.salesforce.com/s/articleView?id=data.c360_a_create_external_activation_platform_activation_target.htm&release=264.0.0&type=5 "To publish segments to your external advertising platforms like Amazon Ads, create an external platform activation target in Data 360. An external platform can have multiple activation targets, but you can attach only one activation target to an external platform account.").

- [LinkedIn CAPI](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-linkedincapi-connector.html)
- Meta CAPI
- TikTok CAPI
- Snapchat CAPI
- Pinterest CAPI
- OpenAI CAPI
- Google Ads CAPI

## CAPI Activation Limits and Considerations

- Each CAPI streaming activation sends up to 30,000 events. When an activation exceeds the limit, Data 360 truncates the activation file and drops the remaining events. To increase the limit to up to 200,000 events, contact your Salesforce account executive.
- CAPI uses streaming DMO activation. You select a data model object (DMO) as the event source. You can’t activate a segment to a CAPI target.
- Each advertising platform enforces API rate limits and a maximum event lookback window. The platform rejects events that exceed its rate limit or fall outside its lookback window.
- Data 360 sends events to the partner platform continuously, at a fixed interval of 5 seconds.
- To expand the customer records available for identity enrichment, create a data graph and associate it with the CAPI activation. See [Data Graphs](https://help.salesforce.com/s/articleView?id=data.c360_a_data_graphs.htm&type=5&language=en_US).
- Mapping optional attributes such as first name, last name, country code, and external IDs improves user match rates on the partner platform.
- The event list in the target platform uses the activation name, not the segment name.