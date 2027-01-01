---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 082586e485cba8f38dbeb06a269f161b01be34d6bd98bf7cb650eebd4faba2e0
title: Considerations for Setting Up Nearby Maps
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/salesforce_maps_setup_nearby_maps_considerations.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.salesforce_maps_setup_nearby_maps_considerations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fe2bc632a23284ed4f6a3843a64eca9c740c578f959b19e17b160528da804289
description: Consider tradeoffs when you show your reps and partners nearby maps in Salesforce records and on sites. You can include nearby maps when you add a Salesforce Maps component to record and site layouts.
products:
  - Sales Cloud
  - Salesforce Maps
release: "264"
---
# Considerations for Setting Up Nearby Maps

Consider tradeoffs when you show your reps and partners nearby maps in Salesforce records and on sites. You can include nearby maps when you add a Salesforce Maps component to record and site layouts.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=sales.salesforce_maps_editions.htm&amp;release=264.0.0&amp;type=5" title="Identify supported Salesforce editions, user interfaces, and product areas.">View supported editions</a>.</td></tr></tbody></table>

Setting up nearby maps to appear in Salesforce records and on sites requires that you:

- Disable clickjack protection. Keep in mind that when you disable clickjack protection, you make Salesforce less secure for your company.
- Provide geocoded data. To geocode your data, plot several layers on the map or run a geocoding batch.

## Supported Objects

Nearby maps support custom objects and these standard objects.

- Account
- Contact
- Case
- Lead
- Opportunity
- Event
- Task
- Asset
- Order
- Product
- Contract
- Campaign
- Service Appointment
- Associated Location
- Address
- Location
- Work Order
- Retail Store
- Visit
- Promotion
- Retail Store KPI
- Product2

## Salesforce Mobile App

Nearby maps aren't intended for use in the Salesforce mobile app.

## Radius

You can enter a decimal radius, such as 2.5 miles. The radius must be from 1 through 3,000.