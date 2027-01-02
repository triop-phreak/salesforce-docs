---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 72a8568beb35dbe72167d3926ab501df9743b412b946b2cf7df158a5db319edf
title: Output Rich Text (Deprecated)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lightning-base-components/lightning-design-system/guides/aura/components/ui/outputRichText/ui-output-rich-text.md
canonical_url: https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/ui-output-rich-text.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1b216e997a6ee2ec0d452deb09563ae64433a266a4171373ddfcf01176f0e463
products:
  - Salesforce Platform
---
# Output Rich Text (Deprecated)

**`ui:outputRichText`**

Deprecated as of API version 47.0. We recommend migrating to Lightning Web Components and using the `lightning-formatted-rich-text` component.

**For Use In**

Lightning Experience, Experience Builder Sites, Salesforce Mobile App, Lightning Out (Beta), Standalone Lightning App


**Develop**


## Deprecation Guidelines

We recommend using [Lightning Web Components](https://developer.salesforce.com/docs/platform/lwc/guide/migrate-map-ui-components.html) whenever possible. When migrating to Lightning Web Components, use [lightning-formatted-rich-text](https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/lightning-formatted-rich-text.html).

For more information, see [Aura Components in the ui Namespace Are Deprecated](https://help.salesforce.com/articleView?id=release-notes.rn_aura_ui_deprecate.htm&type=5&release=232).

## Usage Overview (Deprecated)

A `ui:outputRichText` component represents formatted text and can be used to display input from a `lightning:inputRichText` or `ui:inputRichText` component. Using `lightning:inputRichText` is recommended since `ui:inputRichText` is no longer supported when Lightning Locker is enabled. Similarly, we recommend that you use `lightning:formattedRichText` instead of `ui:outputRichText`.

`ui:outputRichText` renders formatted text. For example, URLs and email addresses enclosed by anchor tags are displayed as hyperlinks.

This example sets bold text and binds the value to a `lightning:inputRichText` and `ui:outputRichText` component. The `slds-text-longform` class adds default spacing and list styling in your output.

```xml
<aura:component>

  <aura:attribute name="myVal" type="String" />

  <aura:handler name="init" value="{! this }" action="{! c.init }" />

  <lightning:inputRichText value="{!v.myVal}" />

  <ui:outputRichText class="slds-text-longform" value="{!v.myVal}" />

</aura:component>
```

During initialization, the value is set on both the `lightning:inputRichText` and `ui:outputRichText` component.

```javascript
({
  init: function (cmp) {
    cmp.set("v.myVal", "<b>Hello!</b>");
  },
});
```

`ui:outputRichText` supports the following HTML tags: `a`, `b`, `br`, `big`, `blockquote`, `caption`, `cite`, `code`, `col`, `colgroup`, `del`, `div`, `em`, `h1`, `h2`, `h3`, `hr`, `i`, `img`, `ins`, `kbd`, `li`, `ol`, `p`, `param`, `pre`, `q`, `s`, `samp`, `small`, `span`, `strong`, `sub`, `sup`, `table`, `tbody`, `td`, `tfoot`, `th`, `thead`, `tr`, `tt`, `u`, `ul`, `var`, `strike`.

Supported HTML attributes include: `accept`, `action`, `align`, `alt`, `autocomplete`, `background`, `bgcolor`, `border`, `cellpadding`, `cellspacing`, `checked`, `cite`, `class`, `clear`, `color`, `cols`, `colspan`, `coords`, `datetime`, `default`, `dir`, `disabled`, `download`, `enctype`, `face`, `for`, `headers`, `height`, `hidden`, `high`, `href`, `hreflang`, `id`, `ismap`, `label`, `lang`, `list`, `loop`, `low`, `max`, `maxlength`, `media`, `method`, `min`, `multiple`, `name`, `noshade`, `novalidate`, `nowrap`, `open`, `optimum`, `pattern`, `placeholder`, `poster`, `preload`, `pubdate`, `radiogroup`, `readonly`, `rel`, `required`, `rev`, `reversed`, `rows`, `rowspan`, `spellcheck`, `scope`, `selected`, `shape`, `size`, `span`, `srclang`, `start`, `src`, `step`, `style`, `summary`, `tabindex`, `target`, `title`, `type`, `usemap`, `valign`, `value`, `width`, `xmlns`.



**Specifications**



