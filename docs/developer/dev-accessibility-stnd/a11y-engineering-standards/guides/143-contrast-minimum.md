---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 28a1c94ed31e9f1a1aca4b2c8e1113bd8c4fb20b7dc08f098c14335f269165bf
title: 1.4.3 Contrast (Minimum) (AA)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/dev-accessibility-stnd/a11y-engineering-standards/guides/143-contrast-minimum.md
canonical_url: https://developer.salesforce.com/docs/cross-cloud/accessibility-engineering-standards/guide/143-contrast-minimum.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b310de50c15318faa75965d66ba1398a99cb16b077aa8a5dd7cf7a0abd86ce1c
---
# 1.4.3 Contrast (Minimum) (AA)

Success Criterion (SC) 1.4.3 Contrast (Minimum) requires that text has at least a 4.5:1 contrast ratio with its background, or 3:1 for large text. This page describes the benefits, requirements, testing steps, example bugs, and fix recommendations.

## Benefits

People with visual impairments, such as low vision or difficulty perceiving contrast, benefit from SC 1.4.3 Contrast (Minimum). Making sure there's sufficient contrast between text and its background helps make written content as accessible as possible. Outside of accessibility, high contrast text also benefits users in bright environments or sunshine.

## Requirements

**note:** Although WCAG guidelines apply to mobile devices and desktop, these requirements and testing steps are mainly aimed at desktop environments.

### WCAG requirements

- Text must have at least a 4.5:1 contrast ratio with its background.
- Large text must have at least a 3:1 contrast ratio with its background.
  - Large text is defined as either:
    - At or above 18 point (24 pixels)
    - At or above 14 point (19 pixels) AND bold

Exceptions include:

- Text on disabled or inactive UI elements
- Text that's solely decorative and not meaningful or required to understand the content
- Text that's part of a logo or brand name

### Salesforce Accessibility Standards

No additional requirements.

**note:** Salesforce Accessibility Standards are specific requirements that go beyond the WCAG guidelines. Salesforce requires them, and bugs are filed against them if they aren't met.

## Best practices

- All text (small or large, and including text on disabled elements) should contrast at least 4.5:1 with its background color.
- When testing, test contrast by using known hex codes from CSS wherever possible to get the most accurate result. Use the eyedropper tool only when the exact hex code is unknown, for example, with text over an image or when text is in front of a gradient with multiple colors.

**note:** Best practices are **strongly recommended** for new designs, features, or user stories, but bugs aren't filed against them.

## Testing protocol

### Tools

Many tools are available to check color contrast. We recommend these tools:

- [Figma Color Contrast Checker](https://www.figma.com/color-contrast-checker/) for checking contrast of text and its background in the design phase
- [WebAIM contrast checker](https://webaim.org/resources/contrastchecker/) for checking contrast when you know the hex codes
- [WebAIM link contrast checker](https://webaim.org/resources/linkcontrastchecker/) for checking contrast of link text colors against both the background and surrounding text (when only color is used to differentiate links from text that isn't a link)

### Manual color contrast testing

To test color contrast manually, enter the foreground (text) color's hex code and the background color into a calculator, which gives you the ratio. The ratio must be at least 4.5:1 for regular text, or 3:1 for large text. If it doesn't meet or exceed the minimum, it's a bug.

**note:** If the background color of text changes due to a hover state, the text must still pass the minimum contrast ratios against the hover background color.

#### Manually testing text over an image or gradient

All parts of text over an image or gradient must pass the minimum contrast ratios. If any part of the text is over a background that doesn't pass, the text fails this SC. To test this, test the colors that appear to contrast the least.

1. Find the actual foreground text hex code in the CSS or design specs, or select a representative pixel of the text (for embedded text) by using an eyedropper tool.
2. One example of an eyedropper tool is in the [WebAIM contrast checker](https://webaim.org/resources/contrastchecker/). Open the color picker, and then select the eyedropper icon.
3. Using the eyedropper, select a pixel from the background that's most similar to the text color and will likely produce the least contrast.
4. Confirm that the contrast ratio is at least 4.5:1 (or 3:1 for large text). If it doesn't meet or exceed the minimum, it's a bug.

## Example bugs

- Regular size text doesn't contrast at least 4.5:1 with the background color.
- Large text doesn't contrast at least 3:1 with the background color.

## Not a bug

- Text that doesn't convey meaning doesn't need to pass the contrast minimums, for example, purely decorative random letters, numbers, or words without meaning.

## Techniques and bug fix recommendations

- Change the color of the text or the background so that regular text has at least a 4.5:1 ratio with its background color, or large text has at least a 3:1 ratio.

## Bug priority and impact levels

| **Impact level** | **Priority** | **Description** |
| ---------------- | ------------ | --------------- |
| Accessibility: Task Blocking | P1 | There isn't sufficient color contrast between foreground and background text colors. This includes the hover and focus state of text, images of text, placeholder text, and text in front of gradients. |

## Resources

- Success Criterion: [1.4.3 Contrast (Minimum)](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html)
- Deque University (requires login): [WCAG 2.2 Conformance Testing Methodology SC 1.4.3 Color Contrast](https://dequeuniversity.com/class/wcag-2.2-conformance/wcag/aa/wcag20aa/1.4.3/1.4.3.a)
- [SLDS: Text and Color Contrast](https://www.lightningdesignsystem.com/2e1ef8501/p/99d436-text-and-color-contrast)
