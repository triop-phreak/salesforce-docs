---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 08a100032a933d61f298d1ee0ef575ebabd59d3b704b5274fa3e24c502d8edd3
title: 2.5.1 Pointer Gestures (A)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/dev-accessibility-stnd/a11y-engineering-standards/guides/251-pointer-gestures.md
canonical_url: https://developer.salesforce.com/docs/cross-cloud/accessibility-engineering-standards/guide/251-pointer-gestures.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 656a8c648869b79404911837dfd71f315fb59675691139e967cc0d33268f0079
---
# 2.5.1 Pointer Gestures (A)

All functionality that uses multipoint or path-based gestures must also be operable with a single pointer using a non-path-based action, such as a single tap, click, or double-tap. This guide covers the benefits, requirements, best practices, testing protocol, and bug fix recommendations for Success Criterion (SC) 2.5.1 Pointer Gestures.

## Benefits

SC 2.5.1 Pointer Gestures makes sure that functionality operated using multipoint or path-based gestures can also be operated with a single pointer without a path-based gesture. User groups that benefit include:

- Users with motor disabilities such as tremors, limited dexterity, or paralysis who can't reliably perform precise multipoint gestures (such as pinch-to-zoom) or path-dependent gestures (such as swipe or draw gestures).
- Users who rely on a single switch, head pointer, mouth stick, or eye-gaze system, all of which typically operate as a single pointer and can't replicate multipoint or path-based gestures.
- Users with cognitive disabilities who may find multipoint gesture interactions difficult to learn or remember.
- Users on desktop environments who may not have a touchscreen at all and rely on a mouse or keyboard instead.

## Requirements

**note:** Although WCAG guidelines are applicable to mobile devices and desktop, these requirements and testing steps are mainly aimed at desktop environments.

### WCAG requirements

All functionality that uses multipoint gestures (such as a two-finger pinch to zoom) or path-based gestures (such as a swipe or draw gesture) must also be operable with a single pointer using a non-path-based action such as a single tap, click, or double-tap.

#### Exceptions to SC 2.5.1

The narrow exception for essential gestures applies if no single-pointer equivalent exists. Examples: a map's pinch-to-zoom isn't essential as it can have zoom buttons, whereas a drawing application requiring specific shapes may qualify.

#### Definitions

- **Single pointer:** An input modality that operates with one point of contact at a time. Examples include a mouse click, single finger tap, or stylus.
- **Multipoint gesture:** A gesture that uses two or more simultaneous contact points on a pointer input device. Examples include pinch-to-zoom, two-finger rotate, and two-finger scroll.
- **Path-based gesture:** A gesture where the movement path of the pointer matters, not just the start and end point. Examples include swipe left/right, a press-and-drag in a specific direction, or a "draw a shape" gesture.

### Salesforce Accessibility Standards

No additional requirements.

**note:** Salesforce Accessibility Standards are specific requirements that go beyond the WCAG guidelines, but are required at Salesforce, and bugs get filed against them if not met.

## Best practices

- Use standard SLDS components (for example, `lightning-carousel`, `lightning-button-menu`) since they satisfy this SC when used correctly. Custom gesture implementations require a single-pointer alternative per the techniques and recommendations below.
- Position single-pointer alternative controls close to the content they operate, so users don't have to search for the alternative. For example, zoom buttons on a map component should appear overlaid on the map itself.
- When gesture shortcuts are provided as an enhancement, make the single-pointer alternative equally discoverable (that is, don't visually de-emphasize it).

**note:** Best practices are **strongly recommended** for new designs, features, or user stories, but bugs aren't filed against them.

## Testing protocol

1. Review the content for any of the following:
   - Swipe interactions: Horizontal or vertical swipe to navigate, dismiss, or reveal content
   - Pinch or spread gestures: Zoom in/out on maps, charts, images, or canvas elements
   - Path-based gestures: Drag in a specific direction (not just moving an element to a target), circular gestures, or multi-directional swipes
   - Two-finger scrolling that's distinct from standard browser scroll behavior on a contained scrollable region
2. For each gesture-controlled interaction identified, confirm that:

   - There is a visible, operable control (button, link, or other single-pointer target) that performs the same action without requiring a gesture.
   - The alternative control is in the same view, not hidden behind a menu or available only in a different mode.
   - The alternative is reachable via Tab and usable via keyboard (if not, log it as a bug under [2.1.1 Keyboard](https://developer.salesforce.com/docs/cross-cloud/accessibility-engineering-standards/guide/211-keyboard.md)).

   If none of these conditions are met, it's a bug.

3. Make sure there is a single-pointer alternative by testing with a mouse (no scrolling gestures, no drag):
   1. Click the alternative control.
   2. Verify it performs the equivalent function. If it doesn't, it's a bug.
4. If testing on a touch device or using Chrome DevTools device emulation (**Toggle device toolbar**, then select a mobile device):
   1. Tap the alternative control with a single tap.
   2. Verify it performs the equivalent function. If it doesn't, it's a bug.

**Code-audit tip:** Search your codebase for custom pointer event handlers such as `pointermove` or `touchmove`. If these exist without a corresponding companion handler on a standard, focusable HTML interactive element (like a `<button>`), you likely have a 2.5.1 violation.

## Example bugs

- A carousel advances only by swiping left or right. There are no previous/next arrow buttons. Users who can't swipe have no way to advance through the carousel.
- An embedded map component supports pinch-to-zoom but provides no zoom in/zoom out buttons.
- A swipeable list view allows users to swipe left on a row to reveal a Delete action. There is no visible button or menu to access the same Delete action without a swipe gesture.
- A data visualization built on a canvas element allows users to draw a selection region by clicking and dragging in a path. There is no click-to-select-all or rectangular marquee alternative operable by single click.

## Not a bug

- Browser-native scrolling isn't functionality defined by the web content and is exempt. This includes standard browser scrolling with a scroll wheel, trackpad two-finger scroll, or touch scroll on a vertically scrolling page.
- Carousels that support swipe but also provide visible previous/next buttons; the gesture is an enhancement and a single-pointer alternative exists.
- Pinch-to-zoom implemented by the browser on the overall viewport (not a custom gesture on a web component) is user agent behavior and isn't in scope of this SC.

## Techniques and bug fix recommendations

- For carousel and swipeable components, add visible previous/next buttons (or equivalent navigation controls) to all carousel and swipeable list components. Make sure the buttons are in the DOM and visible by default, not toggled on only during gesture interaction.
  - In SLDS, recommend `lightning-button-icon` with directional icons.
- For maps and zoomable content, implement zoom in/out buttons overlaid on the map or image container. Use assistive text (for example, `aria-label="Zoom in"` and `aria-label="Zoom out"`) so their purpose is clear to screen reader users.
- For swipe actions (for example, swipe to delete), provide an accessible action menu or overflow button on each row that exposes the same actions (Edit, Delete, and so on) via single click or tap. The SLDS Action Menu or `lightning-button-menu` components are good choices for this pattern.
- For custom gesture libraries, when using pointer event APIs to register touch gestures, always pair the gesture handler with a fallback click handler on a visible button. Don't rely solely on touch event listeners for primary functionality.
- For path-based gesture shortcuts, remove path-based gesture shortcuts entirely unless an equivalent single-pointer control exists. Gesture shortcuts are acceptable on top of accessible controls, but aren't acceptable as the sole interaction method.

## Bug priority and impact levels

| **Impact level**                   | **Priority** | **Description**                                                                                                                                                                                                                             |
| ---------------------------------- | ------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Accessibility: Task Blocking       | P1           | Functionality (such as advancing a carousel, dismissing an overlay, or revealing an action) is only accessible via a multipoint or path-based gesture with no single-pointer alternative. The task cannot be completed without the gesture. |
| Accessibility: Difficult to Finish | P2           | A single-pointer alternative exists but is not visible in the same view, requires additional navigation to locate, or is significantly harder to discover than the gesture.                                                                 |

## Resources

- Success Criterion: [2.5.1 Pointer Gestures](https://www.w3.org/WAI/WCAG22/Understanding/pointer-gestures.html)
- Deque University (requires login): [SC 2.5.1 Pointer Gestures](https://dequeuniversity.com/class/wcag-2.2-conformance/wcag/a/wcag21a/2.5.1/)
