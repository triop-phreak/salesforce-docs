---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f3037116f8f5ec116f10e9f194aba5fac52b24f199d24066b5285f2010376add
title: Formatted Location
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lightning-base-components/lightning-design-system/guides/aura/components/lightning/formattedLocation/aura-formatted-location.md
canonical_url: https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/aura-formatted-location.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 96628c7bccb35575d15c44208ab804e5831b7a65878b4cd6c601299cadbc3748
products:
  - Salesforce Platform
---

# Formatted Location

**`lightning:formattedLocation`**

Displays a geolocation in decimal degrees (DD) using the format [latitude, longitude]. This component requires API version 41.0 and later.

For Aura components only. For LWC development, use [`lightning-formatted-location`](https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/lightning-formatted-location.html).

**For Use In**

Lightning Experience, Experience Builder Sites, Salesforce Mobile App, Lightning Out (Beta), Standalone Lightning App, Mobile Offline


**Example**





**Develop**


A `lightning:formattedLocation` component displays a read-only representation of a latitude and longitude value. Latitude and longitude are geographic coordinates specified in decimal degrees. If one of the values is invalid or outside the allowed range, this component doesn't display anything.

Here are a few examples of latitudes: -30, 45, 37.12345678, -10.0. Values such as 90.5 or -90.5 are not valid latitudes. Here are a few examples of longitudes: -100, -120.9762, 115.84. Values such as 180.5 or -180.5 are not valid longitudes.

This example displays a geolocation with a latitude of 37.7938460 and a longitude of -122.3948370.

```html
<aura:component>
  <lightning:formattedLocation latitude="37.7938460" longitude="-122.3948370" />
</aura:component>
```



**Specifications**



