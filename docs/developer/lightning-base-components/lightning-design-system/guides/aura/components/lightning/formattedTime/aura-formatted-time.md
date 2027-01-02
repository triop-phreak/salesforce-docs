---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e7ef00a95dab5f918b84bb15e9c9afda9d747ead70d340ef9043805e99e23975
title: Formatted Time
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lightning-base-components/lightning-design-system/guides/aura/components/lightning/formattedTime/aura-formatted-time.md
canonical_url: https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/aura-formatted-time.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2d7c17a89f18829ce33cd60961defb3a2c66c7d7f3bbc3a8bdc541c9cf6fdda4
products:
  - Salesforce Platform
---
# Formatted Time

**`lightning:formattedTime`**

Displays a formatted time in user's locale format. This component requires API version 42.0 and later.

For Aura components only. For LWC development, use [`lightning-formatted-time`](https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/lightning-formatted-time.html).

**For Use In**

Lightning Experience, Experience Builder Sites, Salesforce Mobile App, Lightning Out (Beta), Standalone Lightning App, Mobile Offline


**Develop**


A `lightning:formattedTime` component displays a read-only representation of time in the user's locale format. A valid ISO8601 formatted time string must be used.

An ISO8601 formatted time string matches one of the following patterns.

- HH:mm
- HH:mm:ss
- HH:mm:ss.SSS

`HH` is the number of hours that have passed since midnight, and `mm` is the number of minutes that have passed since the start of the hour, `ss` is the number of seconds since the start of the minute and `SSS` is the number of milliseconds since the start of the second. Time is always displayed in Universal Time (UTC).

Offsets aren't supported, and the component ignores them. For example, `14:30+05:00` is treated as `14:30`.

The following example returns `10:12:30 PM`.

```html
<aura:component>
  <lightning:formattedTime value="22:12:30.999" />
</aura:component>
```

Salesforce uses the format HH:mm:ss.SSSZ for time fields. The time field is a timestamp without the date included. Time values in Salesforce are not localized or associated with a time zone.



**Specifications**



