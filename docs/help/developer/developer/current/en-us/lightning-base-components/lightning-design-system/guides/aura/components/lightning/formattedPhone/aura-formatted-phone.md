---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 37cd04a1180763ea72d48ed71948da35a94c3e63ee054416f35e51e37311e18c
title: Formatted Phone
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lightning-base-components/lightning-design-system/guides/aura/components/lightning/formattedPhone/aura-formatted-phone.md
canonical_url: https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/aura-formatted-phone.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e112e7ecef0ab06ff7e3a7fb1c492aa9a3813298a150eb44c33a4f782710feb2
products:
  - Salesforce Platform
---
# Formatted Phone

**`lightning:formattedPhone`**

Displays a phone number as a hyperlink with the tel: URL scheme. This component requires API version 41.0 and later.

For Aura components only. For LWC development, use [`lightning-formatted-phone`](https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/lightning-formatted-phone.html).

**For Use In**

Lightning Experience, Experience Builder Sites, Salesforce Mobile App, Lightning Out (Beta), Standalone Lightning App, Mobile Offline


**Develop**


A `lightning:formattedPhone` component displays a read-only representation of a phone number as a hyperlink using the `tel:` URL scheme. Clicking the phone number opens the default VOIP call application on a desktop. On mobile devices, clicking the phone number calls the number.

If your locale is set to English (United States) or English (Canada), a phone number with 10 or 11 digits that starts with 1 is displayed in the format (999) 999-9999.

Include a "+" sign before the number to display the number in the format +19999999999 instead.

Here are two ways to display (425) 555-0155 as a hyperlink.

```html
<aura:component>
  <p><lightning:formattedPhone value="4255550155"></lightning:formattedPhone></p>
  <p><lightning:formattedPhone value="14255550155"></lightning:formattedPhone></p>
</aura:component>
```

The previous example renders the following HTML.

```html
<a href="tel:4255550155">(425) 555-0155</a> <a href="tel:14255550155">(425) 555-0155</a>
```

Here's how to prevent the US/Canada formatting and display the number with a `+` prefix, even when your locale is set to one of these locales.

```html
<aura:component>
  <p><lightning:formattedPhone value="+14255550155"></lightning:formattedPhone></p>
</aura:component>
```

The previous example renders the following HTML.

```html
<a href="tel:+14255550155">+14255550155</a>
```

To display the phone number in plain text without a hyperlink, set `disabled` to `true`. Disabling the phone number also prevents setting focus on the phone number using the Tab key.

```html
<lightning:formattedPhone value="18005551212" disabled="true" />
```



**Specifications**



