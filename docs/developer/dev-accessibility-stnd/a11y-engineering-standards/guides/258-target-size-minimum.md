---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 070bc65f8e18fd7ff7ad2c72be6b2a50e1cf4550975943ccc702be654dd88131
title: 2.5.8 Target Size (Minimum) (AA)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/dev-accessibility-stnd/a11y-engineering-standards/guides/258-target-size-minimum.md
canonical_url: https://developer.salesforce.com/docs/cross-cloud/accessibility-engineering-standards/guide/258-target-size-minimum.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4ec6b4fe98f2d54474ed84e7b582a0fba013e4c7b263bdfbfbfafef733ba4071
---
# 2.5.8 Target Size (Minimum) (AA)

Success Criterion (SC) 2.5.8 Target Size (Minimum) requires that interactive controls be either a minimum of 24 by 24 CSS pixels in size or have enough surrounding space. This guide explains the requirement, how to test it, and how to fix bugs.

## Benefits

SC 2.5.8 Target Size (Minimum) improves accessibility for users with motor impairments such as tremors, or difficulty with fine motor movements. When buttons or controls are too close together, it can be difficult to accurately click or tap the correct control. Larger controls or more spacing between controls reduce the chance of accidentally clicking or tapping the wrong target.

## Requirements

**note:** Although WCAG guidelines are applicable to mobile devices and desktop, these requirements and testing steps are mainly aimed at desktop environments.

### WCAG requirements

This SC defines **either** a minimum size or minimum spacing for controls. Interactive controls must be one of the following:

1. A minimum of 24 by 24 CSS pixels in size
2. Surrounded by enough space (if the control is smaller than 24 by 24 CSS pixels) so that they have at least a 24 by 24 CSS pixel circle around the interactive area (centered on the middle of the control) that does not intersect with other controls.

**note:** Target size requirements are independent of page zoom. This means that product teams cannot rely on zooming to meet the minimum size or spacing requirements.

The following illustrations show how minimum size or minimum spacing can meet the requirements of this SC.

#### Minimum size

This 24 by 24 CSS pixel control (not to scale) meets the minimum size requirement.

![Mockup illustrating a control that meets the minimum 24 by 24 CSS pixel size](https://developer.salesforce.com/docs/media/258-minimum-24-by-24-control.png)

#### Minimum spacing

These 18 by 18 CSS pixel controls (not to scale) are smaller than the minimum requirement, but you can draw a 24 CSS pixel diameter circle around the interactive area (centered on the middle of the control) that does not intersect with a 24 CSS pixel diameter circle around surrounding controls.

![Mockup illustrating two controls that are 18 by 18 CSS pixels, but you can draw 24 CSS pixel diameter circles around them that don't intersect](https://developer.salesforce.com/docs/media/258-spaced-18-by-18-controls.png)

#### Exceptions to SC 2.5.8

- **Equivalent:** There is a different control on the same page with the same functionality that meets this requirement.
- **Inline:** The control is in a paragraph of text, or its size is otherwise constrained by the line-height of non-interactive text.
- **User agent control:** The size of the target is determined by the user agent (such as the browser).
- **Essential:** A specific presentation of interactive controls is essential (for example, pins close together on a map) or legally required (for example, through governmental layout regulations).

### Salesforce Accessibility Standards

No additional requirements.

**note:** Salesforce Accessibility Standards are specific requirements that go beyond the WCAG guidelines, but are required at Salesforce, and bugs get filed against them if not met.

## Best practices

- Controls should be a minimum 24 by 24 CSS pixel size, regardless of spacing.
- Consider using a minimum target size of 44 by 44 CSS pixels.

**note:** Best practices are **strongly recommended** for new designs, features, or user stories, but bugs aren't filed against them.

## Testing protocol

There are multiple ways to test this SC. To test all interactive controls on your page, use a combination of tools.

### Bookmarklet method

1. If you haven't already, install the following bookmarklet into your browser's bookmarks bar: [24x24 pixel cursor bookmarklet](https://codepen.io/aardrian/pen/eYyjNVg)
2. Enable the bookmarklet, and your cursor will turn into a 24 by 24 pixel square with a plus-shaped target in the center: ![Screenshot of what the cursor looks like when the 24 x 24 pixel bookmarklet is enabled.](https://developer.salesforce.com/docs/media/258-24-by-24-bookmarklet-cursor.png)
3. Using the target, hover over the center of controls to check that one of the following is true:

   - The control underneath the cursor meets the minimum 24 by 24 size.
   - The control is not overlapping with other controls inside this 24 by 24 CSS pixel boundary.

   If neither condition is met, it is a bug.

4. To change your cursor back to normal, use the bookmarklet again.

![Screenshot of 24x24 pixel cursor bookmarklet being used on a "Refresh" control. There is an annotation pointing out the control.](https://developer.salesforce.com/docs/media/258-bookmarklet-on-refresh-control.png)

### Chrome inspector method

1. Open the page being tested in the Chrome browser.
2. Open the Chrome Developer Tools.

#### To measure size only

1. In the **Elements** tab, use the Element Selector tool to hover over a UI control or its node in the code view.
2. The corresponding element is highlighted in the browser window, and the dimensions appear at a corner of it.
3. Check that the minimum size is at least 24 by 24 CSS pixels. If it is not, it is a bug.

![Screenshot of using Chrome's Developer Tools to inspect a node and see the size of the control. The control is 24x24 pixels, which means it passes.](https://developer.salesforce.com/docs/media/258-chrome-inspector-control-size.png)

#### To measure size plus spacing

1. In the **Elements** tab, go to the **Computed** panel. Select a control (and its container, if any) in the **Elements** tab.
2. Use the **Computed** properties panel to see the size of the control, its container, and any padding and margin used to offset it from adjacent controls.
3. Check that the size of the control plus any margin or padding meets the minimum 24 by 24 CSS pixels. If it does not, it is a bug.

## Example bugs

- Controls do not meet the minimum 24 by 24 CSS pixels size requirement.
- Controls do not meet the minimum 24 by 24 CSS pixels spacing requirement.
- Controls are overlapping with each other.

**note:** For detailed information, examples, and illustrations of failures of SC 2.5.8 Target Size (Minimum), see the [Understanding document](https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html).

## Not a bug

- Controls do not meet the minimum 24 by 24 CSS pixels size requirement, but meet the minimum 24 by 24 CSS pixels spacing requirement.

**note:** For detailed information, examples, and illustrations of ways to pass SC 2.5.8 Target Size (Minimum), see the [Understanding document](https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html).

## Techniques and bug fix recommendations

- Increase the size of the control so that it meets the minimum 24 by 24 CSS pixel size requirement.
- Increase the spacing around the controls so that if a 24 CSS pixel diameter circle is centered on each control, the circles do not intersect another target or the circle for another undersized target.

## Bug priority and impact levels

| **Impact level**                   | **Priority** | **Description**                                                                                                                                  |
| ---------------------------------- | ------------ | ------------------------------------------------------------------------------------------------------------------------------------------------ |
| Accessibility: Difficult to Finish | P2           | The control does not meet the minimum 24 by 24 CSS pixel size, or does not have spacing around it that meets the 24 by 24 CSS pixel minimum. |

## Resources

- Success Criterion: [Understanding SC 2.5.8: Target Size (Minimum)](https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html)
- Deque University (requires login): [WCAG 2.2 Conformance Testing, Detailed Methodology SC 2.5.8 Target Size (Minimum)](https://dequeuniversity.com/class/wcag-2.2-conformance/wcag/aa/wcag22aa/2.5.8/)
