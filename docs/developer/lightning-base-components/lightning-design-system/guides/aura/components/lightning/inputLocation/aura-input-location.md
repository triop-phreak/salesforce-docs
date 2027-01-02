---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2ec544fe2a16d130ac73d4eb397e54c366a5f7ccf045d8704dc2195d5faca509
title: Input Location
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lightning-base-components/lightning-design-system/guides/aura/components/lightning/inputLocation/aura-input-location.md
canonical_url: https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/aura-input-location.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: cfc32b563ea74cbf24de49273aa26f6e55ea021a9082ac471ea814298e25f206
products:
  - Salesforce Platform
---

# Input Location

**`lightning:inputLocation`**

Represents a geolocation compound field that accepts a latitude and longitude value. This component requires API version 41.0 and later.

For Aura components only. For LWC development, use [`lightning-input-location`](https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/lightning-input-location.html).

**For Use In**

Lightning Experience, Experience Builder Sites, Salesforce Mobile App, Lightning Out (Beta), Standalone Lightning App, Mobile Offline


**Example**





**Develop**


A `lightning:inputLocation` component represents a geolocation compound field that accepts user input for a latitude and longitude value. Latitude and longitude are geographic coordinates specified in decimal degrees. The geolocation compound field allows you to identify locations by their latitude and longitude. The latitude field accepts values within -90 and 90, and the longitude field accepts values within -180 and 180. An error message is displayed when you enter a value outside of the accepted range.

Here are a few examples of latitudes: -30, 45, 37.12345678, -10.0. Values such as 90.5 or -90.5 are not valid latitudes. Here are a few examples of longitudes: -100, -120.9762, 115.84. Values such as 180.5 or -180.5 are not valid longitudes.

This example displays a geolocation compound field with a latitude of 37.7938460 and a longitude of -122.3948370.

```html
<aura:component>
  <lightning:inputLocation
    label="My Coordinates"
    latitude="37.7938460"
    longitude="-122.3948370"
  />
</aura:component>
```

You can use custom labels that display translated values. For more information, see the [Lightning Aura Components Developer Guide](https://developer.salesforce.com/docs/atlas.en-us.lightning.meta/lightning/labels_intro.htm).

## Input Validation

Client-side input validation is available for this component. You can require the user to make a selection by setting `required="true"`. An error message is automatically displayed when an item is not selected and `required="true"`.

To check the validity states of an input, use the `validity` attribute, which is based on the `ValidityState` object. You can access the validity states in your client-side controller. This `validity` attribute returns an object with `boolean` properties.

You can override the default message by providing your own value for `messageWhenValueMissing`.

To programmatically display error messages on invalid fields, use the `reportValidity()` method. For custom validity error messages, display the message using `setCustomValidityForField()` and `reportValidity()`. For more information, see the [`lightning:input`](https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/aura-input.html) documentation.



**Specifications**



