---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e2d332b7959fe96f3430c1fa6216d7709e6e69524ca09d10edeb685886782dc2
title: Formatted Address
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lightning-base-components/lightning-design-system/guides/aura/components/lightning/formattedAddress/aura-formatted-address.md
canonical_url: https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/aura-formatted-address.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: fd48fe6a1d16ebb68499761a528b217d2141af90743d48d5c6188c6db7ee0993
products:
  - Salesforce Platform
---

# Formatted Address

**`lightning:formattedAddress`**

Displays a formatted address that provides a link to the given location on Google Maps. This component requires API version 42.0 and later.

For Aura components only. For LWC development, use [`lightning-formatted-address`](https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/lightning-formatted-address.html).

**For Use In**

Lightning Experience, Experience Builder Sites, Salesforce Mobile App, Lightning Out (Beta), Standalone Lightning App


**Example**





**Develop**


A `lightning:formattedAddress` component displays addresses in a format and field order that's determined by the user's Salesforce locale.

Specify a valid address using attributes for `street`, `city`, `country`, `province`, and `postalCode`.

This example displays an address.

```html
<aura:component>
  <lightning:formattedAddress
    street="1 Market St."
    city="San Francisco"
    country="US"
    province="CA"
    postalCode="94105"
  />
</aura:component>
```

The output looks like this in the en-US locale.

1 Market St.

San Francisco, CA 94105

US

By default, the address is displayed as a link that opens the given location in Google Maps in a new tab. The link follows the format `https://www.google.com/maps/?q=your+address`.

In the example, the link would be `https://www.google.com/maps/?q=121%20Spear%20St.%0ASan%20Francisco,%20CA%2094105%0AUS`.

Specify the `disabled` attribute to display the address in plain text without a link.

## Specifying Coordinates for Mapping

You can provide the `latitude` and `longitude` attributes in addition to the address fields. This enables faster map rendering by avoiding the geocode processing that's required for street addresses on Google Maps. The formatted address displays the street address fields, but the link URL uses the latitude and longitude for Google Maps.

This example displays an address and uses latitude and longitude for mapping.

```html
<aura:component>
  <lightning:formattedAddress
    street="1 Market St."
    city="San Francisco"
    country="US"
    province="CA"
    postalCode="94105"
    latitude="37.792179"
    longitude="-122.392735"
  />
</aura:component>
```

The link URL with latitude and longitude follows the format `https://www.google.com/maps/?q=37.792179,-122.392735`.

## Showing a Static Map

Use the `showStaticMap` attribute to display a map with your address. The address and the static map are both linked to Google Maps.

```html
<aura:component>
  <lightning:formattedAddress
    street="1 Market St."
    city="San Francisco"
    country="US"
    province="CA"
    postalCode="94105"
    showStaticMap="true"
  />
</aura:component>
```



**Specifications**



