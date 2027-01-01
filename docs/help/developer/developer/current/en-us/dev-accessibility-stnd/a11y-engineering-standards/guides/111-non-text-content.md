---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 417667ce6ea5399a2ec444813435ae26be95eeda0aef464773223dcabd37c0d9
title: 1.1.1 Non-text Content (A)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/dev-accessibility-stnd/a11y-engineering-standards/guides/111-non-text-content.md
canonical_url: https://developer.salesforce.com/docs/cross-cloud/accessibility-engineering-standards/guide/111-non-text-content.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 003650a18759cbb5aabbb99afd8254bf17459832177a750fa419e96e7464308a
---
# 1.1.1 Non-text Content (A)

This guide explains Success Criterion (SC) 1.1.1 Non-text Content. It covers the text alternative requirements for images, icons, charts, graphs, and audio, how to test them, and how to fix common bugs.

## Benefits

Success Criterion (SC) 1.1.1 Non-text Content provides accessibility for users with visual or hearing disabilities. It gives text alternatives for meaningful images, icons, charts, graphs, and audio-only content, such as podcasts. It also prevents decorative content from cluttering screen reader output.

## Requirements

**note:** Although WCAG guidelines are applicable to mobile devices and desktop, these requirements and testing steps are mainly aimed at desktop environments.

### WCAG requirements

All non-text content (visual and audio) must have a text alternative that serves the equivalent purpose, or must be ignored if purely decorative.

Specific examples include:

1. **Images used as links or controls (for example, icon buttons):** Active images need a descriptive text alternative or accessible name that serves the same purpose and meaningfully conveys the image's function.
2. **Informative images:** Images (and icons) that convey content must have a descriptive text alternative that serves the same purpose and presents the same information as the image.
3. **Complex images:** Images that are too complex to be fully described in a short text alternative must have their purpose described using an extended text alternative, such as:
   - Descriptive text paragraphs
   - An accessible data table
4. **Decorative images:** Images that are decorative or have content already conveyed in text must not be given a text alternative that is exposed to assistive technology.
5. **Audio or video (that is, time-based media):** Text alternatives must be provided to identify the purpose of the video or audio content.
6. **CAPTCHA:** Interactions designed to verify human users must not rely on a single sense.

### Salesforce Accessibility Standards

No additional requirements.

**note:** Salesforce Accessibility Standards are specific requirements that go beyond the WCAG guidelines, but are required at Salesforce, and bugs get filed against them if not met.

## Testing protocol

1. Identify any non-text content on the page. This can include:
   - Icons
   - Graphs and charts
   - Photographs
   - Illustrations
   - Images used as decoration alone
   - Video or audio content
2. Make sure all non-text content that is meaningful has an appropriate text alternative conveying its purpose, or that it's ignored by assistive technologies if solely decorative. Techniques to do this include:

   - Use a screen reader to navigate to the image or icon. Listen for a text alternative in the speech output, or if it is decorative and non-meaningful, listen to make sure it is skipped over.
   - If the image is a graph or chart, make sure there is a long-form text alternative such as a paragraph or a table somewhere in the page content.
   - Right-click the element and inspect it by using the inspect tool, as in the following image.

   ![Screenshot of Salesforce homepage with Chrome's inspector tool showing that the Salesforce logo link has a text alternative of "Salesforce Home"](https://developer.salesforce.com/docs/media/111-salesforce-home-logo-text-alternative.png)

## Example bugs

- An informative image `<img>` is not given an `alt` attribute, which causes screen readers to read only the image's filename.
- A decorative image without informational content is not ignored with a null `alt` attribute `alt=""`
  - This includes an image with an `alt` attribute of `alt="Empty Alt"` or something similar. Screen readers will read "Empty Alt" rather than ignoring the image.
- There is no long-form text equivalent that presents the data within a chart or graph.

## Not a bug

- If an image repeats information already presented in text, it does not necessarily need alternative text and can be ignored by assistive technology with a null `alt` attribute: `alt=""`

## Techniques and bug fix recommendations

- Informative images `<img>` must have an `alt` attribute conveying the information in the image, such as `alt="Codey giving a thumbs up"`
- SVG images must have proper text alternatives (for example with `role="img"` and `aria-label` on the `<svg>` element, or `role="img"` with `aria-labelledby` pointing to a `<title>` inside the SVG). For other examples, see [Creating Accessible SVGs](https://www.deque.com/blog/creating-accessible-svgs/).
- Icons must have a label describing the function of the icon. For example, `aria-label="Search"` instead of `aria-label="Magnifying Glass"`
- Purely decorative and non-informative images `<img>` must be ignored by assistive technology by giving them a null `alt` attribute: `alt=""`
- Purely decorative and non-informative SVGs must be ignored by assistive technology with the `aria-hidden="true"` or `role="none"` attribute.
- Complex images such as charts must be conveyed in text, for example with descriptive paragraphs or a data table with equivalent information.
- Time-based media (such as video or audio-only content) must at minimum be given a text description of its purpose.

### Quick technique reference

| **Image type**    | **Goal**                          | **Example techniques**                             |
| ----------------- | --------------------------------- | -------------------------------------------------- |
| Informative image | Describe the meaning of the image | `<img alt="Sales trend showing 10% growth">`       |
| Decorative image  | Hide from screen readers          | `<img alt="">` or `aria-hidden="true"`             |
| Functional icon   | Describe the action               | `<button aria-label="Close">`                      |
| Graph or chart    | Provide an equivalent to the data | Use a data table, paragraph, or `aria-describedby` |

## Bug priority and impact levels

| **Impact level**                   | **Priority** | **Description**                                                                                                                                                                                  |
| ---------------------------------- | ------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Accessibility: Task Blocking       | P1           | Alt text descriptions are not provided for informative images. Note that this also applies to images that are uploaded, such as in a chat feature. There must be an option to include `alt` text. |
| Accessibility: Task Blocking       | P1           | Interactive elements such as navigation items and buttons use images without providing text alternatives (for example, image-only buttons or links).                                             |
| Accessibility: Difficult to Finish | P2           | Complex images (such as charts) exist and are exposed to screen readers, but only announce their presence. Long-form description is missing.                                                     |
| Accessibility: Limited Impact      | P3           | Decorative images `<img>` or `<svg>` contain duplicative alternative text, leading to redundant announcements by screen readers.                                                                 |
| Accessibility: Limited Impact      | P3           | Decorative `<img>` or `<svg>` elements are missing the `alt=""` attribute or `aria-hidden="true"`, which are needed to hide them from screen readers.                                            |

## Resources

- Success Criterion: [1.1.1 Non-text Content](https://www.w3.org/WAI/WCAG22/Understanding/non-text-content.html)
- Deque University (requires login): [WCAG 2.2 Conformance Testing Methodology SC 1.1.1 Non-text Content](https://dequeuniversity.com/class/wcag-conformance/interpreting/wcag/a/1.1.1/)
