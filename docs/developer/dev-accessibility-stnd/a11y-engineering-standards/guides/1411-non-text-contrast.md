---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: cb6e1978c19d64fe251946d51078e1ae47d01ba8ececa92ec4f46f1451ac1df6
title: 1.4.11 Non-text Contrast (AA)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/dev-accessibility-stnd/a11y-engineering-standards/guides/1411-non-text-contrast.md
canonical_url: https://developer.salesforce.com/docs/cross-cloud/accessibility-engineering-standards/guide/1411-non-text-contrast.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 322cc50a33da9bbc0574fcb9ca3a657f2f97f6650391f6624960498d1f4ae303
---
# 1.4.11 Non-text Contrast (AA)

Success Criterion (SC) 1.4.11 Non-text Contrast requires UI components, controls, and graphical objects that convey information to have at least a 3:1 contrast ratio with adjacent colors. This standard describes the requirements, best practices, how to test them, example bugs, and recommended fixes.

## Benefits

People with visual impairments, such as low vision or difficulty perceiving contrast, benefit from SC 1.4.11 Non-text Contrast. Visual non-text information, such as icons, controls, or other graphical elements, can be essential for using digital products. Make sure there's enough contrast between these elements and their background. Outside of accessibility, high contrast also benefits users in bright environments or sunshine.

## Requirements

**note:** Although WCAG guidelines are applicable to mobile devices and desktop, these requirements and testing steps are mainly aimed at desktop environments.

### WCAG requirements

- UI components, controls, and graphical objects conveying information must have at least a 3:1 contrast ratio with adjacent colors. This also includes focus states and hover states.
- Exceptions include:
  - Disabled or inactive UI elements
  - Elements that are solely decorative and not meaningful to understand the content

**note:** If a background color change is used as a hover state, the hovered area doesn't need to meet the minimum 3:1 contrast ratio with its background. This is because hover states are considered supplemental and not essential for the purposes of WCAG. However, if a background color change hover state causes the foreground non-text element to no longer meet minimum contrast requirements, this is a violation.

The mockup below shows a table. The "Example 2" row has a hover state that consists of a background change from white to blue. Although the blue against the surrounding white background doesn't pass the 3:1 ratio (1.5:1), it's exempt.

The gray remove (X) icon has a 3.8:1 contrast ratio against the blue hover background, so it passes 1.4.11 Non-text Contrast.

![Mockup of table to illustrate a hover state change](https://developer.salesforce.com/docs/media/1411-table-row-hover-state.png)

### Salesforce Accessibility Standards

No additional requirements.

**note:** Salesforce Accessibility Standards are specific requirements that go beyond the WCAG guidelines, but are required at Salesforce, and bugs get filed against them if not met.

## Best practices

- Disabled controls should also have a contrast ratio of at least 3:1 with adjacent colors, so users with low vision can perceive that they're there in a disabled state.

**note:** Best practices are **strongly recommended** for new designs, features, or user stories, but bugs aren't filed against them.

## Testing protocol

### Tools

Many tools are available to check color contrast. We recommend several:

- [Figma Color Contrast Checker](https://www.figma.com/color-contrast-checker/) for checking contrast of graphical objects and their background in the design phase
- [WebAIM contrast checker](https://webaim.org/resources/contrastchecker/) for checking contrast when you know the hex codes

### Manual color contrast testing

#### Manual testing with known hex codes

1. Enter the graphical object color's hex code and the background color into a calculator, which gives you the ratio.
2. Confirm that the contrast ratio is at least 3:1 between the foreground and background colors. If it doesn't meet or exceed the minimum, it's a bug.

#### Manual testing using eyedropper tool

1. Select a representative pixel from the graphical item and from its background using an eyedropper tool, and enter the hex codes into a calculator. One example of an eyedropper tool is in the [WebAIM contrast checker](https://webaim.org/resources/contrastchecker/). Open the color picker, and then select the eyedropper icon.
2. Confirm that the contrast ratio is at least 3:1 between the foreground and background colors. If it doesn't meet or exceed the minimum, it's a bug.

#### Manually testing items over an image or gradient

All parts of graphical items over an image or gradient must pass the minimum contrast ratios. If any part of the graphic is over a background that doesn't, it fails this SC. To test this, test the colors that appear to contrast the least.

1. Find the actual foreground object hex code in the CSS or design specs, or select a representative pixel of the object using an eyedropper tool. One example of an eyedropper tool is in the [WebAIM contrast checker](https://webaim.org/resources/contrastchecker/). Open the color picker, and then select the eyedropper icon.
2. Using the eyedropper, select a pixel from the background that is most similar to the graphical object's color and will likely produce the least contrast.
3. Confirm that the contrast ratio is at least 3:1 between the foreground and background colors. If it doesn't meet or exceed the minimum, it's a bug.

## Example bugs

- The graphical item doesn't contrast at least 3:1 with the adjacent background color.
- A focus state or hover state causes a UI element to no longer have a 3:1 contrast ratio with all adjacent colors.

## Not a bug

- Graphical items that don't convey meaning don't need to pass the contrast minimums, for example, purely decorative icons that don't convey meaning.

## Techniques and bug fix recommendations

- Change the color of the foreground or the background so that it has at least a 3:1 ratio between the two.

## Bug priority and impact levels

| **Impact level**             | **Priority** | **Description**                                                                                                                  |
| ---------------------------- | ------------ | -------------------------------------------------------------------------------------------------------------------------------- |
| Accessibility: Task Blocking | P1           | There is not sufficient color contrast for the visual presentation of form elements, borders, focus indicators or visual images. |

## Resources

- Success Criterion: [1.4.11 Non-text Contrast](https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html)
- Deque University (requires login): [WCAG 2.2 Conformance Testing Methodology SC 1.4.11 Non-text Contrast](https://dequeuniversity.com/class/wcag-2.2-conformance/wcag/aa/wcag21aa/1.4.11/)
