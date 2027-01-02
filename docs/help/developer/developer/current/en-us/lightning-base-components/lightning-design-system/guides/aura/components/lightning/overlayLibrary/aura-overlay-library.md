---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9467782111e2ad927871182d567a84e205e44ad528140efef691e7332f2ee2c4
title: Overlay Library
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lightning-base-components/lightning-design-system/guides/aura/components/lightning/overlayLibrary/aura-overlay-library.md
canonical_url: https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/aura-overlay-library.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 996430ad319bab49ccdfac48a0038067a5257df5013575bc921668f9ce6575af
products:
  - Salesforce Platform
---
# Overlay Library

**`lightning:overlayLibrary`**

Provides methods to display messages via modals and popovers. This component requires API version 41.0 and later.

For Aura components only. For LWC development, use [`lightning/modal`](https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/lightning-modal.html).

**For Use In**

Lightning Experience, Experience Builder Sites, Salesforce Mobile App


**Develop**


The `lightning:overlayLib` component provides access to methods you can use in your components to open and close modals and popovers.

Modals and popovers are overlays that display messages on the current app window. Modals display a dialog in the foreground of the app, interrupting a user’s workflow and drawing attention to the message. Popovers display relevant information when you hover over a reference element. Popovers can also be opened by other user interaction, such as clicking a button.

Include one `<lightning:overlayLibrary aura:id="overlayLib"/>` tag in the component that triggers the modal or popover, where `aura:id` is a unique local ID. Only one tag is needed in a component to open multiple messages.

Include the tag also in a component that closes a modal or popover, even if it doesn't open them.

## Displaying Modals

A modal is triggered by user interaction, which can be a click of a button or link. The user must then interact with the modal before regaining control over the app. The modal blocks interaction with everything else on the page until it's dismissed. Press the Escape key or click the X close button to close the modal.

You can customize the modal header, body, and footer using parameters and components.

Modals inherit styling from [modals](https://v1.lightningdesignsystem.com/components/modals) in the Lightning Design System.

Here’s an example of a component `c:modalOpener` that uses a button to open a modal. When clicked, the button displays a modal with a custom body that's defined in another component.

**modalOpener.cmp**

```html
<aura:component>
  <lightning:overlayLibrary aura:id="overlayLib" />
  <lightning:button
    name="modal"
    label="Show Modal"
    onclick="{!c.handleShowModal}"
  />
</aura:component>
```

The `modalOpenerController.js` client-side controller displays the modal. To create and display a modal, pass in the modal parameters using `component.find('overlayLib').showCustomModal()`, where `overlayLib` matches the `aura:id` specified in the `<lightning:overlayLibrary>` tag in the component markup. This example dynamically creates a custom body using `$A.createComponent()`.

**modalOpenerController.js**

```javascript
({
  handleShowModal: function (component, evt, helper) {
    var modalBody;
    $A.createComponent("c:modalContent", {}, function (content, status) {
      if (status === "SUCCESS") {
        modalBody = content;
        component.find("overlayLib").showCustomModal({
          header: "Application Confirmation",
          body: modalBody,
          showCloseButton: true,
          cssClass: "mymodal",
          closeCallback: function () {
            alert("You closed the alert!");
          },
        });
      }
    });
  },
});
```

`c:modalContent` is a custom component that displays an icon and message as shown in this markup.

**modalContent.cmp**

```html
<aura:component>
  <lightning:icon
    size="medium"
    iconName="action:approval"
    alternativeText="Approved"
  />
  Your application has been approved.
</aura:component>
```

The `showCloseButton` parameter when set to `true` causes the X close button to be displayed. The `cssClass` parameter specifies a class to apply to the modal.

Any custom CSS class you add with the `cssClass` parameter must be accompanied by the `cMyCmp` class, where `c` is your namespace and `MyCmp` is the name of the component that creates the modal. For this example, the class is `cModalOpener`. Adding this class ensures that the custom styling is properly scoped.

The `closeCallback` parameter causes a function to be called when the modal is closed. Firing an event is a typical use case.

_Create a Modal Footer _

Pass in a footer for the modal by using the `footer` parameter. You can pass a string or a component to include buttons, for example. Here's a client-side controller that creates a custom body and custom footer using `$A.createComponents()`.

**modalOpenerController.js**

```javascript
({
  handleShowModalFooter: function (component, event, helper) {
    var modalBody;
    var modalFooter;
    $A.createComponents(
      [
        ["c:modalContent", {}],
        ["c:modalFooter", {}],
      ],
      function (components, status) {
        if (status === "SUCCESS") {
          modalBody = components[0];
          modalFooter = components[1];
          component.find("overlayLib").showCustomModal({
            header: "Application Confirmation",
            body: modalBody,
            footer: modalFooter,
            showCloseButton: true,
            cssClass: "my-modal,my-custom-class,my-other-class,cModalOpener",
            closeCallback: function () {
              alert("You closed the alert!");
            },
          });
        }
      }
    );
  },
});
```

`c:modalFooter` is a custom component that displays Cancel and OK buttons as shown in this markup. The footer component includes the `<lightning:overlayLibrary aura:id="overlayLib"/>` tag so it can call the `notifyClose()` method in the client-side controller.

**modalFooter.cmp**

```html
<aura:component>
  <lightning:overlayLibrary aura:id="overlayLib" />
  <lightning:button name="cancel" label="Cancel" onclick="{!c.handleCancel}" />
  <lightning:button
    name="ok"
    label="OK"
    variant="brand"
    onclick="{!c.handleOK}"
  />
</aura:component>
```

`modalFooterController.js` defines what happens when you click the footer buttons. The `handleCancel` function uses the `notifyClose()` method from the overlay library.

**modalFooterController.js**

```javascript
({
  handleCancel: function (component, event, helper) {
    //closes the modal or popover from the component
    component.find("overlayLib").notifyClose();
  },
  handleOK: function (component, event, helper) {
    //do something
  },
});
```

`showCustomModal()` returns a promise, which is useful if you want to get a reference to the modal when it’s displayed. See [Closing Modals and Popovers](#closing-modals-and-popovers) for more information.

## `showCustomModal()` Parameters

| Parameter         | Type     | Description                                                                                        |
| ----------------- | -------- | -------------------------------------------------------------------------------------------------- |
| `header`          | Object   | The content displayed in an optional heading at the top of the modal.                              |
| `body`            | Object   | The content displayed in the body of the modal.                                                    |
| `footer`          | Object   | The content displayed in the optional modal footer.                                                |
| `showCloseButton` | Boolean  | Specifies whether to display the X close button on the corner of the modal. The default is `true`. |
| `cssClass`        | String   | A comma-separated list of CSS classes for the modal. Applies to visible markup only.               |
| `closeCallback`   | Function | A callback function that’s called when the modal is closed.                                        |

## Displaying Popovers

Popovers display contextual information related to a particular element called the reference element. Popovers don’t interrupt like modals. A popover can be displayed when you hover over the reference element or click it. Popovers can also be opened by other user interaction, such as clicking a button, similar to modals.

Pressing the Escape key closes the popover. You can set a timeout to close it automatically. The popover is displayed after the reference element by default.

Popovers offer less customization than modals. The body and CSS can be customized but the popover doesn't provide a header or footer. You can pass in text or a custom component for the body.

Popovers inherit styling from [popovers](https://v1.lightningdesignsystem.com/components/popovers) in the Lightning Design System.

Here’s an example component `c:popoverOpener` that contains a button and a `div` reference element. When clicked, the button displays a popover. The popover also displays when you hover over the `div` element.

**popoverOpener.cmp**

```html
<aura:component>
  <lightning:overlayLibrary aura:id="overlayLib" />
  <lightning:button
    name="popover"
    label="Show Popover"
    onclick="{!c.handleShowPopover}"
  />
  <div class="popover1" onmouseover="{!c.handleShowPopover}">
    Popover should display if you hover over here.
  </div>
</aura:component>
```

This `popoverOpenerController.js` client-side controller displays the popover. To create and display a popover, pass in the popover parameters using `component.find('overlayLib').showCustomPopover()`, where `overlayLib` matches the `aura:id` on the `lightning:overlayLibrary` instance.

Although this example passes in a string to the popover `body` parameter, you can also pass in a custom component like in the previous modal example.

**popoverOpenerController.js**

```javascript
({
  handleShowPopover: function (component, event, helper) {
    component
      .find("overlayLib")
      .showCustomPopover({
        body: "Popovers are positioned relative to a reference element",
        referenceSelector: ".popover1",
        cssClass: "popoverclass,cPopoverOpener",
      })
      .then(function (overlay) {
        component._overlay = overlay;
        setTimeout(function () {
          //close the popover after 3 seconds
          if (component._overlay) {
            component._overlay.close();
          }
        }, 3000);
      });
  },
});
```

The `referenceSelector` specifies the class selector that's assigned to the `div` reference element. Note that the `referenceSelector` value must be unique for each popover in the DOM. If a page has multiple components that display popovers, you can generate a unique CSS selector based on something that's unique to the element.

Any custom CSS class you add with the `cssClass` parameter must be accompanied by the `cMyCmp` class, where `c` is your namespace and `MyCmp` is the name of the component that creates the popover. For this example, `cPopoverOpener` is the class name. Adding this class ensures that the custom styling is properly scoped.

`showCustomPopover()` returns a promise, which is useful if you want to get a reference to the popover when it’s displayed. See [Closing Modals and Popovers](#closing-modals-and-popovers) for more information about using a promise to close overlays.

The CSS class sets the minimum height on the popover.

```language-css
.THIS.popoverclass {
    min-height: 100px;
}
```

To append popover modifier classes, include them in `cssClass`. The following example adds the `slds-popover_walkthrough` class for a dark theme. The pointer is hidden and replaced by the `slds-nubbin_left` class. To hide the pointer, add the following CSS rule.

```language-css
.THIS.no-pointer .pointer{
    visibility: hidden;
}
```

Update the `cssClass` parameter. The `cMyCmp` class corresponds to your namespace and component name, and is case-sensitive.

```language-css
cssClass: "slds-nubbin_left,slds-popover_walkthrough,no-pointer,cMyCmp"
```

## `showCustomPopover()` Parameters

| Parameter           | Type   | Description                                                                                                                                                                                 |
| ------------------- | ------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `body`              | Object | The content displayed body of the popover.                                                                                                                                                  |
| `referenceSelector` | Object | The unique CSS selector of the reference element to which the popover applies. You can't reuse selectors within a page. The popover is displayed to the right of the reference element.     |
| `cssClass`          | String | A comma-separated list of CSS classes for the popup. If specifying custom classes, include the class that corresponds to your namespace and component name. Applies to visible markup only. |

## Closing Modals and Popovers

There are two methods to close an overlay.

- `close()` method directly closes the modal or popover
- `notifyClose()` method fires an event that makes the modal or popover close itself

_Using `close()`_

The `close()` method relies on the overlay instance returned by `showCustomModal()` or `showCustomPopover()` in a promise. An overlay is separate from the component that opens it, so the overlay is not accessible to the component. The overlay instance must be added to the component before you can close it from the component.

This example shows how to use the `close()` method. The `showCustomModal()` method used in `handleShowModal()` returns a promise which provides the modal instance. Use the promise to obtain the instance and cache it in the component. This instance is used to close the modal directly from the component that opened the modal.

The `handleCallback()` method shows how a component such as `c:openModal` can use the `close()` method to close the modal that it opened, in response to an event or callback. The `handleCallback()` method sets a timeout to close the overlay.

```javascript
handleShowModal: function(component) {
    component.find('overlayLib').showCustomModal({
        //modal parameters
    }).then(function (overlay) {
        // cache the overlay into the component
        component._overlay = overlay;
    });

}
...

// close the modal by calling overlay.close()
// after a number of seconds
handleCallback: function (component) {
    setTimeout(function(){
        //close the modal after 10 seconds
       if (component._overlay &&  component._overlay.isValid()) {
           component._overlay.close();
       }
    }, 10000);
});
```

_Using `notifyClose()`_

The `notifyClose()` method fires a close event, which bubbles up to the instance of the overlay. The modal or popover closes itself when it receives the close event. This method is useful for closing the overlay from a component other than the component that opened it.

For example, if you use a content component for the modal body, the content component can use `notfiyClose()` to close the modal without knowing the modal instance.

```javascript
({
  handleOK: function (component, event, helper) {
    component.find("overlayLib").notifyClose();
  },
});
```

## Design Guidelines

A modal can show an action in progress, confirm a user action, or communicate about an error. A user shouldn’t see multiple warning modals in one flow. Contrastingly, a popover calls attention to a problem or a potential problem with a field or record. For more information, see [Messaging Design Guidelines](https://lightningdesignsystem.com/guidelines/messaging/overview/).

## See Also

[Dynamically Creating Components](https://developer.salesforce.com/docs/atlas.en-us.lightning.meta/lightning/js_cb_dynamic_cmp_async.htm)

[Component IDs](https://developer.salesforce.com/docs/atlas.en-us.lightning.meta/lightning/components_ids.htm)



**Specifications**



