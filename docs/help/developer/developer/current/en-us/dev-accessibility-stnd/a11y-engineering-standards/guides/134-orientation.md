---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 900b67575f676a7c10d9ec022078842eaeef55830cf6dde051d6c59cecdc159d
title: 1.3.4 Orientation (AA)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/dev-accessibility-stnd/a11y-engineering-standards/guides/134-orientation.md
canonical_url: https://developer.salesforce.com/docs/cross-cloud/accessibility-engineering-standards/guide/134-orientation.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6f14dffb7c9ce6084afdfec9a12ff7a3cfcfa7cc1edbcf453453525d36514f29
---
# 1.3.4 Orientation (AA)

Success Criterion (SC) 1.3.4 Orientation requires that content doesn't restrict its view and operation to a single display orientation, such as portrait or landscape, unless a specific orientation is essential. This page describes the benefits, requirements, testing steps, example bugs, and fix recommendations.

## Benefits

SC 1.3.4 Orientation benefits users whose devices are mounted in a fixed orientation and can't be freely rotated. Primary user groups that benefit include:

- Users with motor disabilities who have mounted their device to a wheelchair or other assistive equipment
- Users whose assistive technology, such as switch access or an eye-tracking device, is calibrated to a specific orientation
- Users who have set a device-level rotation lock for accessibility reasons and depend on content working correctly in whichever orientation they have fixed

**note:** Although [Salesforce Help documentation](https://help.salesforce.com/s/articleView?language=en_US&id=xcloud.getstart_browsers_sfx.htm&type=5) states that only Landscape mode is supported on iPad, Salesforce Core web applications don't programmatically lock the screen orientation. Therefore, Core inherently passes this SC, and developers must make sure their components don't introduce hardcoded orientation locks.

## Requirements

**note:** Although SC 1.3.4 addresses mobile and tablet experiences, this standard is written for desktop environments in particular (Salesforce Core specifically). Testing protocols for this standard are constrained to desktop-based environments that use viewport emulation.

### WCAG requirements

Content must not restrict its view and operation to a single display orientation, such as portrait or landscape. Exceptions exist only when a specific orientation is essential to the function of the content, for example:

- A check deposit feature where portrait orientation is essential to correctly capture the document with the device camera
- An interface where landscape orientation is essential to display a functional element (such as a piano keyboard) in a usable way

### Salesforce Accessibility Standards

No additional requirements.

**note:** Salesforce Accessibility Standards are specific requirements that go beyond the WCAG guidelines. Salesforce requires them, and bugs are filed against them if they aren't met.

## Best practices

- For content-dense components such as data tables, complex forms, or multi-column layouts, consider intentionally optimizing the layout for both orientations rather than relying on one orientation to carry the experience.

**note:** Best practices are **strongly recommended** for new designs, features, or user stories, but bugs aren't filed against them.

## Testing protocol

### Using Chrome DevTools

1. Open the page in Chrome and open Developer Tools (F12).
2. Select the **Toggle device toolbar** icon to simulate a mobile or tablet viewport.
3. Use the **Rotate** button in the device toolbar to switch between portrait and landscape orientations.
4. Make sure that content doesn't break, disappear, or explicitly demand that the user rotate back. If content breaks, disappears, or demands a rotation, it's a bug.
5. Inspect the codebase for `screen.orientation.lock()` or CSS rules such as `@media (orientation: landscape)` that completely hide content when flipped.

## Example bugs

- Orientation is locked and can't be changed.
- A component renders its content or controls out of view, truncated, or inaccessible in one orientation because the orientation is restricted programmatically.

## Not a bug

- If a specific orientation is essential to the function of the content (such as a camera-dependent feature or a musical instrument interface), restricting to that orientation isn't a bug under 1.3.4.
- If the user engages the device's operating system rotation lock, that's outside the control of the content and isn't a bug.
- If a component's layout isn't optimized for one orientation but content is still fully accessible and operable in that orientation (for example, content reflows awkwardly but is readable and all controls are reachable), that's a usability concern rather than a 1.3.4 bug.

## Techniques and bug fix recommendations

- Use SLDS responsive layout classes and the SLDS Grid blueprint to build components that adapt to different viewport dimensions, including orientation changes.
- Avoid hardcoded pixel dimensions. Use relative units (`em`, `rem`, `%`) and flexible containers instead.
- Remove `screen.orientation.lock()` calls or CSS orientation media query restrictions unless a documented essential justification exists.
- If a data table or complex layout is genuinely difficult to use in portrait, consider providing a simplified view or collapsing columns (rather than locking orientation) so content remains operable in both orientations.

## Bug priority and impact levels

| **Impact level** | **Priority** | **Description** |
| ---------------- | ------------ | --------------- |
| Accessibility: Limited Impact | P3 | Users can't operate the UI in their preferred orientation (portrait or landscape) unless a specific orientation is essential for the functionality. |

## Resources

- Success Criterion: [1.3.4 Orientation](https://www.w3.org/WAI/WCAG22/Understanding/orientation.html)
- Deque University (requires login): [SC 1.3.4 Orientation](https://dequeuniversity.com/class/wcag-conformance/interpreting/wcag/aa/wcag21aa/1.3.4/)
