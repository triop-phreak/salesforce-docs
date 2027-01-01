---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f7d34a732ad253f862c0d7bca1d4a7c04a419b5247a6ba1f62d7880dfdc30929
title: 2.5.2 Pointer Cancellation (A)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/dev-accessibility-stnd/a11y-engineering-standards/guides/252-pointer-cancellation.md
canonical_url: https://developer.salesforce.com/docs/cross-cloud/accessibility-engineering-standards/guide/252-pointer-cancellation.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d87f65536b7a90f7ea512f7ec555c478889698b327ce762db9a148d1f108a265
---
# 2.5.2 Pointer Cancellation (A)

For functionality that can be operated using a single pointer, users must be able to cancel an accidental activation. This guide covers the benefits, requirements, best practices, testing protocol, and bug fix recommendations for Success Criterion (SC) 2.5.2 Pointer Cancellation.

## Benefits

SC 2.5.2 Pointer Cancellation benefits users who may accidentally activate controls with a pointer (mouse, touch, or stylus). When functions execute only on the up-event (and not the down event), users can cancel an accidental activation by moving the pointer away from the control before releasing it.

User groups that benefit include:

- Users with motor disabilities such as tremors or limited dexterity who may press a control unintentionally.
- Users with cognitive disabilities who need time to reconsider an action after pressing a control.
- Users on touch devices who may accidentally tap a control and benefit from being able to slide their finger off the element before lifting to cancel.
- Users of voice input and switch access software who may trigger a down event inadvertently during navigation.

## Requirements

**note:** Although WCAG guidelines are applicable to mobile devices and desktop, these requirements and testing steps are mainly aimed at desktop environments.

### WCAG requirements

For functionality that can be operated using a single pointer, at least one of the following must be true:

- **No Down-Event:** The down event of the pointer is not used to execute any part of the function.
- **Cancel or Undo:** Completion of the function is on the up-event, and a mechanism is available to cancel the function before completion or to undo the function after completion.
- **Up Reversal:** The up-event reverses any outcome of the preceding down event.
- **Essential:** Completing the function on the down event is essential (see the following exception).

**Exception:** If completing the function on the down event is essential to the experience (such as a virtual piano where sound must play immediately on key press) the requirement doesn't apply.

#### Definitions

- **Down-event:** The trigger event that fires when a pointer is pressed down. In web interfaces this is the `mousedown`, `pointerdown`, or `touchstart` event.
- **Up-event:** The trigger event that fires when a pointer is released. In web interfaces, the up-event is captured by `mouseup`, `pointerup`, or `touchend`. The standard `click` event fires immediately following these up-events and satisfies this criterion.
- **Single pointer:** Any input that operates with one point of contact, including a mouse, finger tap, or stylus.

### Salesforce Accessibility Standards

No additional requirements.

**note:** Salesforce Accessibility Standards are specific requirements that go beyond the WCAG guidelines, but are required at Salesforce, and bugs get filed against them if not met.

## Best practices

- Use the native `onclick` event handler rather than `onmousedown`, `ontouchstart`, or `onpointerdown` when activating any control. In LWC, `<button onclick={handleAction}>` fires on the up-event by default.
  - `onclick` satisfies both pointer and keyboard interactions.
- For destructive or irreversible actions, pair 2.5.2 compliance with a confirmation dialog or undo mechanism as an additional safeguard, for example, a persistent toast notification with an Undo action after a record deletion.
- When implementing custom sliders or range inputs, provide visual feedback on drag but commit the value only on the up-event (`pointerup` or `mouseup`) so users can cancel by releasing outside the valid range.
- On touch interfaces, use LWC's `onclick` rather than `ontouchstart` to make sure cancellation behavior is consistent across pointer types.

**note:** Best practices are **strongly recommended** for new designs, features, or user stories, but bugs aren't filed against them.

## Testing protocol

No specialized tools are required to test this SC. To test, observe whether a function executes on pointer press (down event) or pointer release (up-event), and whether the user can cancel an accidental activation.

### Click-and-drag cancellation test (mouse)

This is the primary test method for desktop.

1. Position the pointer over an interactive control (button, link, custom control).
2. Press and hold the mouse button down. Don't release.
3. While holding, drag the pointer outside the boundary of the control.
4. Release the mouse button outside the control.
5. Verify that the function did NOT execute. If the function fires on press rather than release, it's a bug.

### Code inspection method

Use this method to identify potential failures before manual testing.

1. Open Chrome DevTools and use the **Elements** tab or the **Event Listeners** panel to inspect controls.
2. Select a control and open the **Event Listeners** panel. Look for `mousedown`, `pointerdown`, or `touchstart` handlers attached to the element or any of its ancestors.
3. If a down event handler is present, review the handler code to determine whether it executes the control's primary function or only begins a preparatory action (such as initiating a drag).
4. If the down event handler executes the primary function, verify whether a cancel or undo mechanism is available. If no cancel or undo mechanism is available, it's a bug.

## Example bugs

- A Delete button or destructive action executes on `mousedown`. The user presses the button accidentally, and because the function fires before they can release and move away, they can't cancel it.
- A custom Send button for a message or email fires its send action on `pointerdown`. The user has no way to cancel after pressing.
- A custom file upload drop zone executes a file attachment action on `pointerdown` rather than waiting for the pointer to be released within the target.

## Not a bug

- Native HTML element behavior (with no added JavaScript handlers) is handled automatically by the browser, so native HTML elements automatically pass this SC.
- Drag-and-drop interactions where the down event only begins the drag operation. The down event initiates dragging (not function completion), and the function (the drop) completes on the up-event. The drag phase itself isn't a function execution.
- Scrolling on touch interfaces. Scrolling isn't a "function" in the context of this SC and is exempt.
- Sliders and range inputs that provide real-time visual feedback during drag but only commit the final value on pointer release (`mouseup`, `pointerup`). Continuous visual updates during drag don't constitute function execution under this SC.
- Virtual keyboards, on-screen piano keys, or similar instruments where executing on the down event is essential to the experience.
- Two-step interactions where the down event opens a menu or sub-control, and the function executes only when the user selects an item from that sub-control on the up-event.

## Techniques and bug fix recommendations

- Use standard SLDS components wherever possible (for example, `lightning-button`, `lightning-button-icon`). Base components are pre-vetted for pointer cancellation.
- Replace `onmousedown`, `ontouchstart`, and `onpointerdown` handlers with `onclick` for any handler that executes a function. In LWC, `onclick` is equivalent to a `click` event listener and fires on the up-event.
- If a feature requires action on the down event (for example, a UI pattern that previews a result on press), implement an Undo mechanism that allows the user to reverse the action after release (for example, the preview disappears on mouse up).

## Bug priority and impact levels

| **Impact level**                   | **Priority** | **Description**                                       |
| ---------------------------------- | ------------ | ----------------------------------------------------- |
| Accessibility: Task Blocking       | P1           | An irreversible action is executed on the down event. |
| Accessibility: Difficult to Finish | P2           | A reversible action is executed on the down event.    |

## Resources

- Success Criterion: [2.5.2 Pointer Cancellation (A)](https://www.w3.org/WAI/WCAG22/Understanding/pointer-cancellation.html)
