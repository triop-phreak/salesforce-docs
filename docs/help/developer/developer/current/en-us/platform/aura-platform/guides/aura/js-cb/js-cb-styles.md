---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 47581ab0a145a2028379a0454ec5b48c38e4327db08ab066ed5e6d6074f65012
title: Adding and Removing Styles
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/aura-platform/guides/aura/js-cb/js-cb-styles.md
canonical_url: https://developer.salesforce.com/docs/platform/aura-platform/guide/js-cb-styles.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0463139efe6e621fce8c6f9f6a16cd27fb9932558037d1f725834899e164488b
products:
  - Salesforce Platform
---

# Adding and Removing Styles

You can add or remove a CSS style on a component or element during runtime.

To retrieve the class name on a component, use `component.find('myCmp').get('v.class')`, where `myCmp` is the `aura:id` attribute value.

To append and remove CSS classes from a component or element, use the `$A.util.addClass(cmpTarget, 'class')` and `$A.util.removeClass(cmpTarget, 'class')` methods.

## Component Source


```nolang
<aura:component>
    <div aura:id="changeIt">Change Me!</div><br />
    <lightning:button onclick="{!c.applyCSS}" label="Add Style" />
    <lightning:button onclick="{!c.removeCSS}" label="Remove Style" />
</aura:component>

```

## CSS Source


```nolang
.THIS.changeMe {
    background-color:yellow;
    width:200px;
}

```

## Client-side Controller Source


```javascript
{
    applyCSS: function(cmp, event) {
        var cmpTarget = cmp.find('changeIt');
        $A.util.addClass(cmpTarget, 'changeMe');
    },
    
    removeCSS: function(cmp, event) {
        var cmpTarget = cmp.find('changeIt');
        $A.util.removeClass(cmpTarget, 'changeMe');
    }
}

```

The buttons in this demo are wired to controller actions that append or remove the CSS styles. To append a CSS style to a component, use `$A.util.addClass(cmpTarget, 'class')`. Similarly, remove the class by using `$A.util.removeClass(cmpTarget, 'class')` in your controller. `cmp.find()` locates the component using the local ID, denoted by `aura:id="changeIt"` in this demo.

## Toggling a Class

To toggle a class, use `$A.util.toggleClass(cmp, 'class')`, which adds or removes the class.

The `cmp` parameter can be component or a DOM element.

**note:** We recommend using a component instead of a DOM element. If the utility function is not used inside `afterRender()` or `rerender()`, passing in `cmp.getElement()` might result in your class not being applied when the components are rerendered. For more information, see [Events Fired During the Rendering Lifecycle](https://developer.salesforce.com/docs/platform/aura-platform/components/components-lifecycle.md).

To hide or show markup dynamically, see [Dynamically Showing or Hiding Markup](https://developer.salesforce.com/docs/platform/aura-platform/guide/js-cb-show-hide-markup.md#dynamically-showing-or-hiding-markup).

To conditionally set a class for an array of components, pass in the array to `$A.util.toggleClass()`.

```javascript
mapClasses: function(arr, cssClass) {
    for(var cmp in arr) {
        $A.util.toggleClass(arr[cmp], cssClass);
    }
}
```

**See Also**  


-   [Handling Events with Client-Side Controllers](https://developer.salesforce.com/docs/platform/aura-platform/js/js-client-side-controller.md)
-   [CSS in Components](https://developer.salesforce.com/docs/platform/aura-platform/components/components-css.md)
-   [Component Bundles](https://developer.salesforce.com/docs/platform/aura-platform/components/components-bundle.md)

