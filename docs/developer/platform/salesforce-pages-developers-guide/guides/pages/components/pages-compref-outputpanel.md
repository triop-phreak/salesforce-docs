---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 02b91b7a238c9a7d94e17233c8a515005d91a31bf5f0cc5ff5b3c60705a4377c
title: apex:outputPanel
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/salesforce-pages-developers-guide/guides/pages/components/pages-compref-outputpanel.md
canonical_url: https://developer.salesforce.com/docs/platform/salesforce-pages-developers-guide/guide/pages-compref-outputpanel.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: be80bce85561965df1bac38322691e2f35f907056f970017f867640baca1b9f7
products:
  - Salesforce Platform
---

# apex:outputPanel

A set of content that is grouped together, rendered with an HTML `<span>` tag, `<div>` tag, or neither. Use an `<apex:outputPanel>` to group components together for AJAX refreshes.

Use this component to get user input for a controller method that does not correspond to a field on an sObject. Only `<apex:inputField>` and `<apex:outputField>` can be used with sObject fields.

This component supports [HTML pass-through attributes](https://developer.salesforce.com/docs/atlas.en-us.pages.meta/pages/pages_html_features_pass_through_attributes.htm) using the "html-" prefix. Pass-through attributes are attached to the generated container tag, `<div>` or `<span>`, depending on the value of the `layout` attribute.

## Span Example

```apex
<!-- Spans do not add any additional formatting to the body of the outputPanel.  -->
<apex:outputPanel id="thePanel">My span</apex:outputPanel>
```

The example above renders the following HTML:

```html
<span id="thePanel">My span</span>
```

## Div Example

```apex
<!-- Divs place the body of the outputPanel within the equivalent of an HTML paragraph tag.  -->
<apex:outputPanel id="thePanel" layout="block">My div</apex:outputPanel>
```

The example above renders the following HTML:

```html
<div id="thePanel">My div</div>
```

## Attributes

|Attribute Name|Attribute Type|Description|Required?|API Version|Access|
|--------------|--------------|-----------|---------|-----------|------|
|`dir`|String|The direction in which the generated HTML component should be read. Possible values include "RTL" (right to left) or "LTR" (left to right).| |10.0|global|
|`id`|String|An identifier that allows the outputPanel component to be referenced by other components in the page.| |10.0|global|
|`lang`|String|The base language for the generated HTML output, for example, "en" or "en-US". For more information on this attribute, see [the W3C specifications](http://www.w3.org/TR/REC-html40/struct/dirlang.html).| |10.0|global|
|`layout`|String|The layout style for the panel. Possible values include "block" (which generates an HTML div tag), "inline" (which generates an HTML span tag), and "none" (which does not generate an HTML tag). If not specified, this value defaults to "inline". Note: If layout is set to "none", for each child element with the rendered attribute set to "false", the outputPanel generates a span tag with the ID of the child, and a style attribute set to "display:none". While the content isn't visible, JavaScript can still access the elements through the DOM ID, making it possible to update the child elements.| |10.0|global|
|`onclick`|String|The JavaScript invoked if the onclick event occurs--that is, if the user clicks the output panel.| |10.0|global|
|`ondblclick`|String|The JavaScript invoked if the ondblclick event occurs--that is, if the user clicks the output panel twice.| |10.0|global|
|`onkeydown`|String|The JavaScript invoked if the onkeydown event occurs--that is, if the user presses a keyboard key.| |10.0|global|
|`onkeypress`|String|The JavaScript invoked if the onkeypress event occurs--that is, if the user presses or holds down a keyboard key.| |10.0|global|
|`onkeyup`|String|The JavaScript invoked if the onkeyup event occurs--that is, if the user releases a keyboard key.| |10.0|global|
|`onmousedown`|String|The JavaScript invoked if the onmousedown event occurs--that is, if the user clicks a mouse button.| |10.0|global|
|`onmousemove`|String|The JavaScript invoked if the onmousemove event occurs--that is, if the user moves the mouse pointer.| |10.0|global|
|`onmouseout`|String|The JavaScript invoked if the onmouseout event occurs--that is, if the user moves the mouse pointer away from the output panel.| |10.0|global|
|`onmouseover`|String|The JavaScript invoked if the onmouseover event occurs--that is, if the user moves the mouse pointer over the output panel.| |10.0|global|
|`onmouseup`|String|The JavaScript invoked if the onmouseup event occurs--that is, if the user releases the mouse button.| |10.0|global|
|`rendered`|Boolean|A Boolean value that specifies whether the component is rendered on the page. If not specified, this value defaults to true.| |10.0|global|
|`style`|String|The style used to display the outputPanel component, used primarily for adding inline CSS styles.| |10.0|global|
|`styleClass`|String|The style class used to display the outputPanel component, used primarily to designate which CSS styles are applied when using an external CSS stylesheet..| |10.0|global|
|`title`|String|The text to display as a tooltip when the user's mouse pointer hovers over this component.| |10.0|global|

