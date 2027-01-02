---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b0e6baffcb09cd53f0590fe72f5c1eca3d818dc6fa89d7cb1ef92a0d9f26ee02
title: Formatted Email
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lightning-base-components/lightning-design-system/guides/aura/components/lightning/formattedEmail/aura-formatted-email.md
canonical_url: https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/aura-formatted-email.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d6d0b72fb799f772ee439e9d25de2dd03529aaddf62786d4614db08a52d1bb01
products:
  - Salesforce Platform
---

# Formatted Email

**`lightning:formattedEmail`**

Displays an email as a hyperlink with the mailto: URL scheme. This component requires API version 41.0 and later.

For Aura components only. For LWC development, use [`lightning-formatted-email`](https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/lightning-formatted-email.html).

**For Use In**

Lightning Experience, Experience Builder Sites, Salesforce Mobile App, Lightning Out (Beta), Standalone Lightning App, Mobile Offline


**Example**





**Develop**


A `lightning:formattedEmail` component displays a read-only representation of an email address as a hyperlink using the `mailto:` URL scheme. Clicking on the email address opens the default mail application for the desktop or mobile device.

This example displays an email address with an email icon. The email address is displayed as the default label.

```html
<aura:component>
  <lightning:formattedEmail value="hello@example.com" />
</aura:component>
```

This example prevents the display of the email icon.

```html
<aura:component>
  <lightning:formattedEmail value="hello@example.com" hideIcon="true" />
</aura:component>
```

Multiple email addresses are supported. The label "Send a group email" is displayed as a hyperlink in this example.

```html
<aura:component>
  <lightning:formattedEmail
    value="email@example.com,hello@example.com"
    label="Send a group email"
  />
</aura:component>
```

This example creates an email address with values for cc, subject, and email body. The label is displayed as a hyperlink.

```html
<aura:component>
  <lightning:formattedEmail
    value="hello@example.com?cc=email@example.com&subject=My%20subject &body=The%20email%20body"
    label="Send us your feedback"
  />
</aura:component>
```



**Specifications**



