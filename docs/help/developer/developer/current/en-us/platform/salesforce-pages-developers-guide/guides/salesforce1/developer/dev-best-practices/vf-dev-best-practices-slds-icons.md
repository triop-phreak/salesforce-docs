---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5d0514d123a4c9897750bdc4b054d4ee16db312f704a86663845433cbac4ddfd
title: Use SLDS Icons in Visualforce
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/salesforce-pages-developers-guide/guides/salesforce1/developer/dev-best-practices/vf-dev-best-practices-slds-icons.md
canonical_url: https://developer.salesforce.com/docs/platform/salesforce-pages-developers-guide/guide/vf-dev-best-practices-slds-icons.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5ce46fd6bdb761cf9dda723d19d44fea724bae1ca849dc05af09d9595e402300
products:
  - Salesforce Platform
---

# Use SLDS Icons in Visualforce

The Lightning Design System (SLDS) includes PNG and SVG (both individual and spritemap) versions of our action, custom, doctype, standard, and utility icons.

To use SVG spritemap icons in your Visualforce page, add the attributes `xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink"`to the `<html>` tag.

```visualforce
<span class="slds-icon_container slds-icon-standard-account" title="description of icon when needed">  
  <svg aria-hidden="true" class="slds-icon">  
    <use xlink:href="{!URLFOR($Asset.SLDS, 'assets/icons/standard-sprite/svg/symbols.svg#account')}"></use>
  </svg>  
   <span class="slds-assistive-text">Icon Assistive Text</span> 
</span>

```

Since the icon is standalone and carries meaning, we placed it inside an outer span with the `slds-icon_container class`.

The icons have no background color out of the box. To set a background color, we apply a second class to the span. To use the default color for a particular icon, construct the name of the icon's specific utility class by concatenating `slds-icon-`, the sprite map name, and `-icon`. Apply that class to the `<span>` element. In the example we are using the "standard" sprite map and the “account” icon so the class is `slds-icon-standard-account`.

Inside the `<span>`, we have a `<svg>` element with the `slds-icon` class. The `<svg>` element in turn contains a \<use> tag that specifies the icon to display based on its `xlink:href` attribute.

To set the xlink:href path:

1.  Select the icon you want to use from the icons page. Make a note of which category it’s in (action, custom, doctype, standard, or utility).
2.  Complete the xlink:href attribute by concatenating the category sprite (for example, “standard-sprite”), /svg/symbols.svg# and the specific icon within it (for example, “account”). This gives us the path assets/icons/standard-sprite/svg/symbols.svg#account.

After the `<svg>` tag, the assistive text is within a span with the `slds-assistive-text` class.

