---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 78b2c9beb80026d59ef594bb130f280c53b1ce842c0392a26dfa26134321c8d0
title: 2.5.7 Dragging Movements (AA)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/dev-accessibility-stnd/a11y-engineering-standards/guides/257-dragging-movements.md
canonical_url: https://developer.salesforce.com/docs/cross-cloud/accessibility-engineering-standards/guide/257-dragging-movements.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 94236aa30455aa26e7a998b9045ebdffd3504a2b544a2a160ace517f7c86699f
---
# 2.5.7 Dragging Movements (AA)

Success Criterion (SC) 2.5.7 Dragging Movements requires an alternative to dragging for people who use a pointing device and have difficulty with dragging dexterity. Any functionality that uses a dragging movement must also be achievable by a single pointer action without dragging.

## Benefits

The purpose of SC 2.5.7 Dragging Movements is to provide an alternative specifically for people using a pointing device who have difficulty with dragging dexterity. This SC makes sure these users can use a pointing device to perform actions without dragging movements.

Users with motor disabilities or low dexterity benefit from this success criterion as they may have difficulty with the precision required to perform drag-and-drop movements. Assistive technologies such as head pointers, eye-gaze systems, or speech-controlled mouse emulators also often lack the accuracy required for drag-and-drop. In addition, users may not have access to a keyboard equivalent, for example if using a touchscreen device.

## Requirements

**note:** Although WCAG guidelines are applicable to mobile devices and desktop, these requirements and testing steps are mainly aimed at desktop environments.

### WCAG requirements

All functionality that uses a dragging movement for operation (such as drag-and-drop interfaces and sliders) must have an alternative that can be achieved by a single pointer action without dragging. For example, if something requires drag-and-drop, it must also be achievable using single pointer interactions (without dragging).

**Definitions:**

- **Single pointer:** An input modality that only targets a single point on the screen at a time. Examples include a mouse, single finger on a touch screen, or a stylus.
- **Single pointer interactions** include clicks, double clicks, taps, dragging motions, and single-finger swipe gestures.
  - **Important note:** Although dragging motions are considered a single pointer interaction, this success criterion specifies that any functionality that uses dragging movement for operation **must** have an alternative that can be achieved by a single pointer interaction without a dragging movement that requires holding down the pointer (mouse, finger, or stylus).
- **Dragging movement:** A UI operation where pressing and holding down a pointer (mouse, finger, or stylus) on an element causes the element (or its visual representation) to follow the pointer's movement.

Although keyboard accessibility for drag-and-drop interfaces is required to meet [SC 2.1.1 Keyboard](https://developer.salesforce.com/docs/cross-cloud/accessibility-engineering-standards/guide/211-keyboard.md), a keyboard equivalent to the drag-and-drop functionality does not satisfy SC 2.5.7 Dragging Movements. This SC is concerned only with single pointer interactions, and only single pointer interactions without dragging can satisfy it. A dragging feature that has a keyboard-accessible equivalent may not be accessible with only clicks or taps.

**note:** This SC specifically applies to web content interpreting pointer actions, not user agent functionality (such as the browser's scroll bar) or assistive technology.

### Salesforce Accessibility Standards

No additional requirements.

**note:** Salesforce Accessibility Standards are specific requirements that go beyond the WCAG guidelines, but are required at Salesforce, and bugs get filed against them if not met.

## Best practices

No additional requirements.

**note:** Best practices are **strongly recommended** for new designs or features/user stories, but bugs aren't filed against them.

## Testing protocol

1. Identify web functionality (not browser/user agent functionality) that uses a dragging movement with a pointer, such as sliders or drag-and-drop interfaces.
2. Make sure the same functionality can be done through an alternative method using a single pointer without dragging. If no such alternative exists, it is a bug.

**Exception:** There may be cases where a dragging movement is essential, for example, playing a game where the aim is to follow a particular track as accurately as possible. These exceptions are rare and unlikely to be found within Salesforce products.

**note:** Testing for keyboard equivalent functionality does not fall under this SC. It falls under [SC 2.1.1 Keyboard](https://developer.salesforce.com/docs/cross-cloud/accessibility-engineering-standards/guide/211-keyboard.md).

## Example bugs

- Dragging motions are the only way to reposition items using a single pointer.

## Not a bug

Many interactions are not evaluated under this SC, but should be evaluated under [SC 2.5.1 Pointer Gestures](https://developer.salesforce.com/docs/cross-cloud/accessibility-engineering-standards/guide/251-pointer-gestures.md), including:

- Swiping is not considered a dragging movement, as its purpose is not to move a UI element.
- Maps or other elements with pinch-to-zoom functionality are exempt from this SC.
- Carousels where the user swipes horizontally to see additional products are not evaluated under this SC.

## Techniques and bug fix recommendations

Design recommendations for single pointer interactions without dragging include, but are not limited to:

- Drag and drop that can be operated by point-and-click alone; in other words, click to select a draggable item, then click the location where it needs to land
- Draggable items that have actionable dropdown menus for sorting that are accessible via single touch. For example, to move an item to a new column, the user could select the new column from a dropdown list that is operable via single pointer or keyboard.
- Drag sorting that includes up and down buttons (see the [SLDS Dueling Picklist](https://www.lightningdesignsystem.com/2e1ef8501/p/763763-dueling-picklist) for example) or position number inputs to move items
- Sliders that can be moved by clicking the track, or sliders with left and right buttons to reposition the slider control

## Bug priority and impact levels

| **Impact level**             | **Priority** | **Description**                                                               |
| ---------------------------- | ------------ | ----------------------------------------------------------------------------- |
| Accessibility: Task Blocking | P1           | Dragging motions are the only way to reposition items using a single pointer. |

## Resources

- Success Criterion: Understanding [SC 2.5.7: Dragging Movements](https://www.w3.org/WAI/WCAG22/Understanding/dragging-movements)
- Deque University (requires login): [WCAG 2.2 Conformance Testing, Detailed Methodology SC 2.5.7 Dragging Movements](https://dequeuniversity.com/class/wcag-2.2-conformance/wcag/aa/wcag22aa/2.5.7/)
