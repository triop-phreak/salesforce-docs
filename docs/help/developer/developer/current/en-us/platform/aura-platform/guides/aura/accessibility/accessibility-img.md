---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 69375d7800747af52967d22868f21e4b26c60f73b3dbe2adf0092d13f10a73f7
title: Using Images and Icons
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/aura-platform/guides/aura/accessibility/accessibility-img.md
canonical_url: https://developer.salesforce.com/docs/platform/aura-platform/guide/accessibility-img.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c884effecd7a923c2b45e5c16b595544c8ac16b39aed36ae545fd7eb740f6828
products:
  - Salesforce Platform
---

# Using Images and Icons

To display images, use the HTML `<img>` element. Include an image in your component by uploading it as a [static resource](https://developer.salesforce.com/docs/platform/aura-platform/expr/expr-resource-value-provider.md) or [content asset](https://developer.salesforce.com/docs/platform/aura-platform/expr/expr-contentasset-value-provider.md).To display an icon, use the `lightning:icon` component, which gives you access to Salesforce Lightning Design System icons or your own custom icon. To display an avatar, use `lightning:avatar`.Consider `lightning:buttonIcon` or `lightning:buttonIconStateful` to display an actionable image such as a Like or Follow image.

Follow these accessibility guidelines when using images and icons in your component.

## Informational Images and Icons

Informational images and icons can provide information that’s not available in the text, such as an image that represents an approved step. Include alternative text for images and icons to help users without access to the images and icons. Use the `alt` attribute with the `<img>` element and `alternativeText` attribute with the base components.

**Image with Alternative Text:**


```nolang
<img src="{!$Resource.profile_pic}" alt="User avatar"/>
```

**Icon with Alternative Text:**


```nolang
<lightning:icon iconName="action:approval" size="large" alternativeText="Indicates approval"/>
```

**Avatar with Alternative Text:**


```nolang
<lightning:avatar src="{!$Resource.profile_pic}" alternativeText="John Smith"/>
```

**Stateful Button Icon with Alternative Text:**

An informational image or icon, such as a Like icon, is actionable and can stand alone in a button or hyperlink.


```nolang
<lightning:buttonIconStateful 
        iconName="utility:like"
        selected="{! v.liked }"
        onclick="{! c.handleLikeButtonClick }"
        alternativeText="Like" />
```

**CSS with Alternative Text:**

If you use CSS to display an informational image, you must provide assistive text.


```html
<div class="Following">
    <span class="slds-assistive-text">Following</span>
</div>
```

## Decorative Images and Icons

Decorative images are images that can be removed without affecting the logic or content of the page. Assistive text is optional for decorative images.

For example, placing an add icon or checkmark icon next to a text label reinforces the text’s meaning but adds no new information. Consider this Follow button with an add icon next to it. When clicked, the button label changes to “Following” and its icon updates to a checkmark. The icons don’t require assistive text.


```nolang
<lightning:buttonStateful
        labelWhenOff="Follow"
        labelWhenOn="Following"
        iconNameWhenOff="utility:add"
        iconNameWhenOn="utility:check"
        state="{! v.buttonstate }"
        onclick="{! c.handleClick }"
    />
```

The base components discussed in this topic implement the [iconography design and accessibility guidelines](https://lightningdesignsystem.com/guidelines/iconography/) in the Salesforce Lightning Design System.

**See Also**  


-   [*Component Library*: lightning:avatar documentation](https://developer.salesforce.com/docs/component-library/bundle/lightning:avatar)
-   [*Component Library*: lightning:buttonIcon documentation](https://developer.salesforce.com/docs/component-library/bundle/lightning:buttonIcon)
-   [*Component Library*: lightning:buttonIconStateful documentation](https://developer.salesforce.com/docs/component-library/bundle/lightning:buttonIconStateful)
-   [*Component Library*: lightning:buttonStateful documentation](https://developer.salesforce.com/docs/component-library/bundle/lightning:buttonStateful)
-   [*Component Library*: lightning:icon documentation](https://developer.salesforce.com/docs/component-library/bundle/lightning:icon)

