---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f2a4c23a26fb7f96ba983f641ba58a1257fe50bc4ae81491c08633b75a1db588
title: 1.4.5 Images of Text (AA)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/dev-accessibility-stnd/a11y-engineering-standards/guides/145-images-of-text.md
canonical_url: https://developer.salesforce.com/docs/cross-cloud/accessibility-engineering-standards/guide/145-images-of-text.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f85fac1959a367090796683de668ab5a01228bc60eb3b436c0b18b3bd0819575
---
# 1.4.5 Images of Text (AA)

Success Criterion (SC) 1.4.5 Images of Text requires that text is presented as real text rather than as an image whenever the same visual presentation can be made using text alone. This standard describes the requirements, how to test them, example bugs, and recommended fixes.

## Benefits

SC 1.4.5 Images of Text primarily benefits users with low vision or reading disabilities such as dyslexia who might need to alter the CSS of a page to be able to read the text. For example, a user might require a high-contrast presentation, larger text, wider spacing between letters, and so on. If informative text is presented in an image and there's no way to alter its presentation, these users can find it difficult or impossible to read the text within the image.

Screen readers can't read images of text unless the meaningful text is also presented in a text alternative (such as `alt="Example text"`). However, text alternatives (which are presented mainly to screen readers) aren't a valid method to pass this SC, because the primary audience is sighted users who likely don't have access to the text alternative.

## Requirements

**note:** Although WCAG guidelines are applicable to mobile devices and desktop, these requirements and testing steps are mainly aimed at desktop environments.

### WCAG requirements

If the same visual presentation can be made using text alone (for example with CSS), an image must not be used to present text.

Exceptions are made if:

- The text in the image is incidental, for example an image of a store front with signs in the windows, or a street sign.
- A particular presentation of text is essential to the information being conveyed. Examples include:
  - Text that is part of a brand's logo
  - A font or typeface sample
- The text is decorative and has no meaning to the page's content, for example the alphabet presented as a decorative background on kids' educational content.
- The image of text can be visually customized (font, size, spacing, background, and so on) to the user's requirements. Zooming the image alone isn't enough, because the image can become pixelated and unclear when resized. This level of customization is very rarely implemented.

### Salesforce Accessibility Standards

No additional requirements.

**note:** Salesforce Accessibility Standards are specific requirements that go beyond the WCAG guidelines, but are required at Salesforce, and bugs get filed against them if not met.

## Testing protocol

1. Identify images of text. Methods include:
   - Right-click and inspect element on items that appear to be images of text.
   - Drag the mouse to highlight text. If an entire image block is highlighted rather than individual words, it's an image.
   - (Firefox) Select View > Zoom > Zoom Text Only. Then, zoom the page content using the browser zoom. If text doesn't enlarge, it's likely an image.
   - Open the browser's Developer Tools and try to change the font size or color of an element. If the text in the image doesn't change, it's not customizable.
2. Identify whether exceptions for the image of text exist, which include:
   - The text is a logo (logos still need text alternatives for screen readers to pass [1.1.1 Non-Text Content](https://developer.salesforce.com/docs/cross-cloud/accessibility-engineering-standards/guide/111-non-text-content.md), however)
   - The text is a preview of how something will look
   - The text is decorative
   - The text is incidental (for example, a street sign appearing in a photo of a building)
   - It's possible for the user to customize the presentation of the text in the image (font, size, spacing, background, and so on)

**note:** Portions of a complex infographic can be exempt if the layout can't be achieved with CSS, but any standalone text (headings, labels) should be text where possible.

If none of the exceptions apply, it's a bug.

## Example bugs

- An Experience Cloud homepage features a hero image where the "Join the Success Ecosystem" call-to-action and subtext are part of the image file itself.
- An infographic uses large, colorful numbers (for example, "99% Uptime") saved as a `.png`. Because this text is informative and could be rendered with HTML/CSS, it's a violation.
- A custom dashboard component uses a `.png` for a "Sales Leaderboard" header because it uses a specific brand font that isn't loaded on the server.

## Not a bug

- Any instance of the Salesforce "cloud" logo that includes the word "Salesforce."
- It's not a bug if the text in the image is reproduced in its entirety as plain text outside the image as well.

## Techniques and bug fix recommendations

- Load custom and brand fonts with `@font-face` and render them as HTML text, rather than presenting them in an image.
- Separate icons from visual labels. For example, if an icon needs a label, use an SVG for the icon and a standard `<span>` or `<div>` for the label. Never include the label text inside the SVG or image file.
- For marketing banners, use CSS positioning to overlay HTML text on top of a background image.

## Bug priority and impact levels

| **Impact level**                   | **Priority** | **Description**                               |
| ---------------------------------- | ------------ | --------------------------------------------- |
| Accessibility: Difficult to Finish | P2           | Images of text are used instead of real text. |

## Resources

- Success Criterion: [1.4.5 Images of Text](https://www.w3.org/WAI/WCAG22/Understanding/images-of-text.html)
- Deque University (requires login): [WCAG 2.2 Conformance Testing Methodology SC 1.4.5 Images of Text](https://dequeuniversity.com/class/wcag-conformance/interpreting/wcag/aa/1.4.5/)
