---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8873092490aa6896c98579e418c8f76a55b3aac8899de19831d514abab2bb8d5
title: Formatted Text
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lightning-base-components/lightning-design-system/guides/aura/components/lightning/formattedText/aura-formatted-text.md
canonical_url: https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/aura-formatted-text.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 135c50a81602600ec79d3d738400fdccba3c16dd084ee04888cb4a73d587ff55
products:
  - Salesforce Platform
---

# Formatted Text

**`lightning:formattedText`**

Displays text, replaces newlines with line breaks, and linkifies if requested. This component requires API version 41.0 and later.

For Aura components only. For LWC development, use [`lightning-formatted-text`](https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/lightning-formatted-text.html).

**For Use In**

Lightning Experience, Experience Builder Sites, Salesforce Mobile App, Lightning Out (Beta), Standalone Lightning App, Mobile Offline


**Example**





**Develop**


A `lightning:formattedText` component displays a read-only representation of text, and can convert URLs and email addresses to links, or "linkify" them. It also converts the `\r` or `\n` characters into `<br />` tags.

By default, URLs and email addresses display as plain text. To display URLs and email addresses in a block of text as links, set `linkify="true"`.

Setting `linkify="true"` wraps URLs and email addresses in anchor tags with `target="_blank"`. If the URL protocol isn't specified in the text, the link's `href` uses `https://` or `http://` to match the host domain's protocol. For example, `www.example.com` is prefixed with `https://` if the host domain's protocol is `https://`. The `href` uses `mailto://` for email addresses.

This example uses domain names without protocols in the text.

```html
<aura:component>
  <lightning:formattedText
    linkify="true"
    value="I like salesforce.com and trailhead.salesforce.com."
  />
</aura:component>
```

The example renders like this.

```html
I like <a target="_blank" href="https://salesforce.com">salesforce.com</a> and
<a target="_blank" href="https://trailhead.salesforce.com"
  >trailhead.salesforce.com</a
>.
```

## Usage Considerations

`lightning:formattedText` supports the following protocols: `http`, `https`, `ftp`, and `mailto`.

If you're working with hyperlinks and need to specify the `target` value, use `lightning:formattedURL` instead. If you're working with email addresses only, use `lightning:formattedEmail`.

For rich text that uses tags beyond anchor tags, use `lightning:formattedRichText` instead.



**Specifications**



