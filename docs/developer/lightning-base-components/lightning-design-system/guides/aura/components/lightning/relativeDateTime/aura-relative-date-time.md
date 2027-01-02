---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: bcfcaa2e7b9bcf7083f57d941ae578d7c4155ee4273a926abe9fc2a27d5e841b
title: Relative Date Time
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lightning-base-components/lightning-design-system/guides/aura/components/lightning/relativeDateTime/aura-relative-date-time.md
canonical_url: https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/aura-relative-date-time.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6ed0e252e1731513231694753ff98aeb6d02830309cd82673ccf2b7c1f0908bb
products:
  - Salesforce Platform
---

# Relative Date Time

**`lightning:relativeDateTime`**

Displays the relative time difference between the source date-time and the provided date-time.

For Aura components only. For LWC development, use [`lightning-relative-date-time`](https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/lightning-relative-date-time.html).

**For Use In**

Lightning Experience, Experience Builder Sites, Salesforce Mobile App, Lightning Out (Beta), Standalone Lightning App


**Example**





**Develop**


The `lightning:relativeDateTime` component displays relative time that shows how much time has passed or how much time is left until a given date/time. It formats the relative time for the current locale following the rules from [Unicode CLDR](http://cldr.unicode.org/translation/date-time-1/date-time-names).

Use the `value` attribute to pass the date to format. When you provide a timestamp or JavaScript Date object, `lightning:relativeDateTime` displays a string that describes the relative time between the current time and the provided time.

The unit of time that's displayed depends on how much time has passed since the provided time, for example, "a few seconds ago" or "5 minutes ago". A given time in the future returns the relative time, for example, "in 7 months" or "in 5 years".

This example returns the relative time between the current time and a given time in the past and future. The time values are set by the `init` handler.

```html
<aura:component>
  <aura:handler name="init" value="{! this }" action="{! c.init }" />
  <aura:attribute name="past" type="Object" />
  <aura:attribute name="future" type="Object" />
  <p><lightning:relativeDateTime value="{! v.past }" /></p>
  <p><lightning:relativeDateTime value="{! v.future }" /></p>
</aura:component>
```

The client-side controller is called during component initialization. The `past` and `future` attributes return:

- 2 hours ago
- in 2 days

```javascript
({
    init: function (cmp) {
        cmp.set('v.past', Date.now()-(2\*60\*60\*1000));
        cmp.set('v.future', Date.now()+(2\*24\*60\*60\*1000));
    }
})
```

Other sample output includes:

- Relative past: a few seconds ago, a minute ago, 2 minutes ago, an hour ago, 2 hours ago, 2 days ago, 2 months ago, 2 years ago
- Relative future: in a few seconds, in a minute, in 2 minutes, in an hour, in 2 hours, in 2 days, in 2 months, in 2 years in 2 days, in 2 months

The user's language setting in an org determines the language displayed for the units of time. If the locale uses a different language, the output uses the language setting and ignores the locale. For example, if you set the locale to Arabic and the language to English, the output uses digits 0-9 for numbers and English instead of Arabic numerals to be consistent with the language on the user interface. For more information, see [Supported Languages](https://help.salesforce.com/articleView?id=faq_getstart_what_languages_does.htm).

Units of time include:

- seconds
- minutes
- hours
- days
- months
- years

To obtain the language and locale information in your org, use the `$Locale` global value provider. For more information, see [\$Locale](https://developer.salesforce.com/docs/atlas.en-us.lightning.meta/lightning/expr_locale_value_provider.htm).



**Specifications**



