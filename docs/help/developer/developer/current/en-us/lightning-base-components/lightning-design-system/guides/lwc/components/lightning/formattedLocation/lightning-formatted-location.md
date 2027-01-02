---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8974f25745bb02371b70a76133bcdbb95c419bf996ef4aa8db8307d3e2dfdec0
title: Formatted Location
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lightning-base-components/lightning-design-system/guides/lwc/components/lightning/formattedLocation/lightning-formatted-location.md
canonical_url: https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/lightning-formatted-location.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2e0594cfd294024f33482ddb3cad0133618e862f886db8d3b92762b7b1b7362c
products:
  - Salesforce Platform
---

# Formatted Location

**`lightning-formatted-location`**

Displays a geolocation in decimal degrees using the format [latitude, longitude].

**For Use In**

Lightning Experience, Experience Builder Sites, Salesforce Mobile App, Lightning Out (Beta), Standalone Lightning App, Mobile Offline


**Example**





**Develop**


A `lightning-formatted-location` component shows a read-only representation
of a latitude and longitude value. Latitude and longitude are geographic
coordinates specified in decimal degrees. If one of the values is invalid or
outside the allowed range, this component doesn't show anything.

Here are a few examples of latitudes: -30, 45, 37.12345678, -10.0. Values such
as 90.5 or -90.5 aren’t valid latitudes. Here are a few examples of
longitudes: -100, -120.9762, 115.84. Values such as 180.5 or -180.5 aren't
valid longitudes.

This example displays a geolocation with a latitude of 37.7938460 and a
longitude of -122.3948370.


```html
<template>
    <lightning-formatted-location
        latitude="37.7938460"
        longitude="-122.3948370"
    >
    </lightning-formatted-location>
</template>
```


## See Also

[_Object Reference for the Salesforce Platform_: Field Types](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/field_types.htm)



**Specifications**



