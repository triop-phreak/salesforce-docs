---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 338032435e9101be6f76514e5518394274198235d93f41a6bba66c0411ac40ee
title: Textarea
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lightning-base-components/lightning-design-system/guides/aura/components/lightning/textarea/aura-textarea.md
canonical_url: https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/aura-textarea.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e1376711e35d33923c163bc5595dbebdf078de6375634b98f074061ffec82552
products:
  - Salesforce Platform
---

# Textarea

**`lightning:textarea`**

Represents a multiline text input.

For Aura components only. For LWC development, use [`lightning-textarea`](https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/lightning-textarea.html).

**For Use In**

Lightning Experience, Experience Builder Sites, Salesforce Mobile App, Lightning Out (Beta), Standalone Lightning App, Mobile Offline


**Example**





**Develop**


A `lightning:textarea` component creates an HTML `textarea` element for entering multiline text input. A textarea field holds an unlimited number of characters.

This component implements styling from [textarea](https://v1.lightningdesignsystem.com/components/textarea/) in the Lightning Design System.

The following example creates a textarea field with a maximum length of 300 characters.

```html
<lightning:textarea value="initial value" label="What are you thinking about?" maxlength="300" />
```

The `rows` attribute and `cols` attribute are not supported. In many browsers, the text area is resizable by default, and a vertical scrollbar is displayed when the content exceeds the number of rows. Specifying the CSS width and height properties is not supported.

You can define a client-side controller action to handle input events like `blur`, `focus`, and `change`. For example, to handle a `change` event on the component, use the `onchange` attribute.

```html
<lightning:textarea
  name="myTextArea"
  value="initial value"
  label="What are you thinking about?"
  onchange="{!c.countLength}"
/>
```

## Input Validation

Client-side input validation is available for this component. Set a maximum length using the `maxlength` attribute or a minimum length using the `minlength` attribute. You can make the textarea field a required field by setting `required="true"`. Note that a disabled textarea field is always valid. An error message is automatically displayed in the following cases:

- A required field is empty when `required` is set to `true`.
- The input value contains fewer characters than that specified by the `minlength` attribute.
- The input value contains more characters than that specified by the `maxlength` attribute.

To check the validity states of an input, use the `validity` attribute, which is based on the `ValidityState` object. You can access the validity states in your client-side controller. This `validity` attribute returns an object with `boolean` properties.

You can override the default message by providing your own values for `messageWhenValueMissing`, `messageWhenBadInput`, `messageWhenTooLong`, or `messageWhenTooShort`.

This example displays a custom message when a required textarea field is empty.

```html
<lightning:textarea
  name="myText"
  required="true"
  label="Your Name"
  messageWhenValueMissing="This field is required."
/>
```

To programmatically display error messages on invalid fields, use the `reportValidity()` method. For custom validity error messages, display the message using `setCustomValidity()` and `reportValidity()`. For more information, see the [`lightning:input`](https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/aura-input.html) documentation.

## Inserting Text Programmatically

You can insert text programmatically in the text area with the `setRangeText()` method, replacing content or inserting new content.

The `setRangeText()` method follows the API of the standard `HTMLInputElement.setRangeText()` method described on [MDN](https://developer.mozilla.org/en-US/docs/Web/API/HTMLInputElement/setRangeText).

`setRangeText()` supports these parameters.

| Parameter   | Type   | Description                                                   |
| ----------- | ------ | ------------------------------------------------------------- |
| replacement | string | The string to insert.                                         |
| start       | number | The 0-based index of the first character to replace.          |
| end         | number | The 0-based index that follows the last character to replace. |
| selectMode  | string | Defines how the selection is set after the text is inserted.  |

Valid values for selectMode are:

- `select` - Selects the inserted text. The text area must have focus when `setRangeText()` is called.
- `start` - Moves the selection to just before the inserted text.
- `end` - Moves the selection to just after the inserted text.
- `preserve` - Attempts to preserve the selection in effect before the insertion. This is the default.

To insert replacement text at the current cursor location, specify only the replacement string and no other parameters. After the insertion, the cursor remains in the original location. If text is selected when the insertion occurs, the text is replaced.

This example uses `setRangeText()` to insert some text at the beginning of the line without replacing any content.

```html
<aura:component>
  <lightning:textarea aura:id="mytextarea" placeholder="Type something interesting" />
  <lightning:button label="Insert Text" onclick="{! c.handleClick }" />
</aura:component>
```

Setting the start and end values to 0 begins the insertion with the character at index 0, but ends at the character before index 0. The result is that no characters are replaced, and the text is inserted in front of the character at index 0.

The selectMode value `select` causes the inserted content to be selected. Call the `focus()` method before `setRangeText()` to enable the selection.

```javascript
({
  handleClick: function (cmp) {
    var textarea = cmp.find("mytextarea");
    textarea.focus();
    textarea.setRangeText("Some new text", 0, 0, "select");
  },
});
```

This example inserts a space at index 10 and removes characters at index 10 through 14. The resulting content of the text area is `0123456789 567890`.

```html
<aura:component>
  <lightning:textarea aura:id="mytextarea" value="012345678901234567890" />
  <lightning:button label="Clip Text" onclick="{! c.handleClick }" />
</aura:component>
```

You can omit the final parameter of `setRangeText()` to use the default select mode, `preserve`.

```javascript
({
  handleClick: function (cmp) {
    const textarea = cmp.find("mytextarea");
    textarea.setRangeText(" ", 10, 15);
  },
});
```

These examples describe the insertion behavior with various `setRangeText()` parameter values.

```javascript
// Insert text at cursor position. Replace any selected text.
textarea.setRangeText("Some new text");

// Insert text to replace characters beginning at index 10 (the 11th
// character) and ending at index 15 (the 16th character). The character
// at index 14 is the last character replaced.
// No selectMode is specified, so the original selection is preserved.
textarea.setRangeText("Some new text", 10, 15);

// Set focus on the text area.
// Insert text as described in the previous example, and then select
// the new text.
textarea.focus();
textarea.setRangeText("Some new text", 10, 15, "select");

// Insert text as described, and place cursor ahead of the new text.
textarea.setRangeText("Some new text", 10, 15, "start");

// Insert text as described, and place cursor after the new text.
textarea.setRangeText("Some new text", 10, 15, "end");

// Insert text as described, and return to the previous selection state.
textarea.setRangeText("Some new text", 10, 15, "preserve");
```

If text is selected when selectMode is preserve and start and end values are specified, the text insertion has no effect on the selected text. The text remains selected and is not replaced.

## Using Autocomplete

Textarea fields can be autofilled, based on your browser's support of the feature. The `autocomplete` attribute passes through its value to the browser.

See [MDN web docs](https://developer.mozilla.org/en-US/docs/Web/HTML/Attributes/autocomplete) for more information.

## Usage Considerations

`lightning:textarea` is responsive to the viewport size. The component dynamically determines the width of the field using the container's layout, so providing a specific width on the component isn't recommended. When the component has a static width, it's no longer responsive to the change on the container's layout, such as when the browser is resized.

Users can't resize read-only text area fields. However, users can resize editable text area fields vertically by default on browsers that support it. You can't prevent users from resizing the text area with the `resize` CSS property.

To prevent users from resizing the field more than a specific width or height, pass in your custom class using the `class` attribute with the `max-width` and `max-height` CSS properties. Using these CSS properties on a read-only field isn't supported.

When working with `lightning:textarea`, consider these usage guidelines.

- Use `lightning:textarea` component with the `disabled` or `readonly` attribute, but not both simultaneously. Applying both `disabled` and `readonly` attributes to the component can result in unexpected behavior.
- When you specify `readonly`, the component displays with a bottom border only. The height of the component can't be changed. Using a styling hook to override the minimum height is also not supported for read-only text area fields. The component determines the height based on the amount of text content in `value`. Specify `readonly` if you want to prevent users from modifying the field, but still allow for interaction, which includes being able to tab into the field, place focus and set `.focus()`, and submit the field `value` with the form.
- When you specify `disabled`, the text area is grayed out, but you can adjust the height of the text area. Specify `disabled` to prevent users from interacting with the text area. In a disabled text area, you can't gain focus or set focus programmatically using `.focus()`. The disabled field value is excluded from form submission.
- The vertical scrollbar is displayed only when `lightning:textarea` is either `disabled` or editable, and when the content exceeds the text area's height. Scrollbars do not appear when `readonly` property is applied, as height is determined by the amount of text content in `value`.

## Accessibility

You must provide a text label for accessibility to make the information available to assistive technology. The label attribute creates an HTML label element for your input component. To hide a label from view and make it available to assistive technology, use the `label-hidden` variant.

When the character count provided by `maxlength` is reached, the component renders an error message as assistive text with `role="alert"`, which notifies users of assistive technologies that the limit is reached.

Resizing the text area field using a keyboard isn't supported. The component uses the native HTML `<textarea>` element, which supports resizing through mouse interaction only.



**Specifications**



