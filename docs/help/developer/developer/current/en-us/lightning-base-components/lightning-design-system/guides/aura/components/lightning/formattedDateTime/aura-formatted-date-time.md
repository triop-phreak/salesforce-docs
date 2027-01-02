---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a819fc8d3c560698cf4f60f75634221cd5b3c2ad44ce3d62b2fe4e1bb86a5fdb
title: Formatted Date Time
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lightning-base-components/lightning-design-system/guides/aura/components/lightning/formattedDateTime/aura-formatted-date-time.md
canonical_url: https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/aura-formatted-date-time.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4f891078b2fca7a82f17914e263162cf69ba376bf09e3eb6c4ccaf2b57328919
products:
  - Salesforce Platform
---

# Formatted Date Time

**`lightning:formattedDateTime`**

Displays formatted date and time.

For Aura components only. For LWC development, use [`lightning-formatted-date-time`](https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/lightning-formatted-date-time.html).

**For Use In**

Lightning Experience, Experience Builder Sites, Salesforce Mobile App, Lightning Out (Beta), Standalone Lightning App, Mobile Offline


**Example**





**Develop**


A `lightning:formattedDateTime` component displays formatted date and time. This component uses the Intl.DateTimeFormat JavaScript object to format date values. The locale set in the Salesforce user preferences determines the formatting. The following input values are supported.

- Date object
- ISO8601 formatted string
- Timestamp

An ISO8601 formatted string matches one of the following patterns.

- YYYY
- YYYY-MM
- YYYY-MM-DD
- YYYY-MM-DDThh:mmTZD
- YYYY-MM-DDThh:mm:ssTZD
- YYYY-MM-DDThh:mm:ss.sTZD

`YYYY` is the year in the Gregorian calendar, `MM` is the month between 01 and 12, and `DD` is the day between 01 and 31. `hh` is the number of hours that have passed since midnight, `mm` is the number of minutes that have passed since the start of the hour, and `ss` is the number of seconds since the start of the minute.

`TZD` is the time zone designator, like `Z`, `+hh:mm` or `-hh:mm`. To indicate that a time is measured in Universal Time (UTC), append a `Z` to a time.

## Default Formatting

When no attributes other than `value` are specified, the component uses the default date format based on the user's locale in Salesforce.

The locale determines the order and format of the month, day, and year. For example, the English (United States) locale's date format is Oct 14, 2020 and the French (France) locale's date format is 14 Oct 2020. The locale doesn't determine the time zone. Time zone is a separate setting.

The locale also determines whether to display time as 24-hour time or 12-hour time with AM and PM.

Specify optional attributes to modify the date and time display, overriding the locale's default formatting.

## Time Zone Considerations

Two different attributes affect the time zone display.

The `timeZoneName` attribute specifies how to display the time zone. Set it to `short` to display a code such as EST, or `long` to display a description such as Eastern Standard Time.

The `timeZone` attribute sets a particular time zone to use to display the date and time, instead of the user device's time zone setting. Specify a time zone from the [IANA Time Zone Database](https://www.iana.org/time-zones), such as `America/New_York`, `Europe/London`, or `Asia/Tokyo`. You can't use a time zone short code such as EST to set the `timeZone` attribute. You can use the code UTC however, as it's the only short code that browsers must recognize.

When using the component to display a date only, include `timeZone="UTC"` to ensure the correct date displays in all time zones. This is especially important if you specify a timestamp for the `value`. Because timestamps contain time and date information, the component converts the date to the user’s timezone in Salesforce and then displays the date.

## Date and Time Display Examples

Here are some examples based on a locale of en-US.

Displays: Jan 11, 2019

```html
<aura:component>
  <lightning:formattedDateTime value="1547250828000" timeZone="UTC" />
</aura:component>
```

Displays: Friday, Jan 11, 19

```html
<aura:component>
  <lightning:formattedDateTime
    value="1547250828000"
    year="2-digit"
    month="short"
    day="2-digit"
    weekday="long"
    timeZone="UTC"
  />
</aura:component>
```

Displays: 1/11/2019, 3:53 PM PST (if user is in PST time zone)

```html
<aura:component>
  <lightning:formattedDateTime
    value="1547250828000"
    year="numeric"
    month="numeric"
    day="numeric"
    hour="2-digit"
    minute="2-digit"
    timeZoneName="short"
  />
</aura:component>
```

Displays: 1/11/2019, 6:53 PM EST

```html
<aura:component>
  <lightning:formattedDateTime
    value="1547250828000"
    year="numeric"
    month="numeric"
    day="numeric"
    hour="2-digit"
    minute="2-digit"
    timeZoneName="short"
    timeZone="America/New_York"
  />
</aura:component>
```

## Date and Time Stored in Salesforce

Salesforce uses the ISO8601 format `YYYY-MM-DD` for date fields, which store a date without time, and includes no time zone information. When formatting dates without time, include `timeZone="UTC"` to ensure the correct date displays in all time zones.

Salesforce uses the ISO8601 format `YYYY-MM-DDThh:mm:ss.SZ` for date/time fields, which stores date/time in UTC.

Assuming a user is in the en-US locale and Pacific time zone, here are two examples for a date field with the value `1965-04-09`.

Displays: Apr 9, 1965

```html
<lightning:formattedDateTime value="{!contact.Birthdate}" timeZone="UTC" />
```

Displays: April 09, 1965

```html
<lightning:formattedDateTime
  value="{!contact.Birthdate}"
  year="numeric"
  day="2-digit"
  month="long"
  timeZone="UTC"
/>
```

Here's an example for a date/time field with the value `2017-12-03T20:00:00.000+00:00`.

Displays: December 03, 2017, 12:00 PM

```html
<lightning:formattedDateTime
  value="{!contact.Next_Meeting__c}"
  year="numeric"
  day="2-digit"
  month="long"
  hour="2-digit"
  minute="2-digit"
/>
```



**Specifications**



