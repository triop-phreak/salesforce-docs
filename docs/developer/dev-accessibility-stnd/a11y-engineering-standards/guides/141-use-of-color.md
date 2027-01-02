---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 34a8d0b76958f6d5521b5dd479a3d0b3a2a60e9c7401d128443296ad3327692c
title: 1.4.1 Use of Color (A)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/dev-accessibility-stnd/a11y-engineering-standards/guides/141-use-of-color.md
canonical_url: https://developer.salesforce.com/docs/cross-cloud/accessibility-engineering-standards/guide/141-use-of-color.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 441df10fd2f2d606be4a22601e2317dac8528c165bcb995b4be1150523eacdab
---
# 1.4.1 Use of Color (A)

Success Criterion (SC) 1.4.1 Use of Color requires that color isn't the only visual means of conveying information, indicating an action, prompting a response, or distinguishing a visual element. This page describes the benefits, requirements, testing steps, example bugs, and fix recommendations.

## Benefits

SC 1.4.1 Use of Color primarily benefits people with color vision deficiency (colorblindness). If color alone conveys errors, changes in status, or other information, users who can't perceive color miss the information.

## Requirements

**note:** Although WCAG guidelines apply to mobile devices and desktop, these requirements and testing steps are mainly aimed at desktop environments.

### WCAG requirements

Make sure that color isn't used as the only visual means of conveying information, indicating an action, prompting a response, or distinguishing a visual element.

Color alone shouldn't be used to distinguish links from surrounding text unless the contrast ratio between the link text and the surrounding text is at least 3:1. This requirement doesn't necessarily mean links need underlines, but using underlines in the default state (for example, not just on focus or hover) is a readily available way to make sure color isn't used alone.

**note:** This SC doesn't discourage using color to convey information. Rather, this SC requires that information conveyed by color also has an alternative accessible method of conveying it, for example, text or a graphical icon.

### Salesforce Accessibility Standards

No additional requirements.

**note:** Salesforce Accessibility Standards are specific requirements that go beyond the WCAG guidelines. Salesforce requires them, and bugs are filed against them if they aren't met.

## Testing protocol

1. Look for any item on the page where color is used to visually convey information, which can include but isn't limited to:
   - Statuses
   - Errors
   - Comparisons (for example, good/bad, low/high)
   - In-line links (presented within a block of text) where color alone, and no other styling such as underline or bold, differentiates the link
2. Check that the information conveyed by color is also conveyed visually without relying on color alone, for example, with:
   - Visual text
   - Icons
   - For in-line links, at least a 3:1 contrast ratio with the surrounding text

It's a bug if color alone is used to convey information without another method that doesn't rely on color alone.

## Example bugs

### Error state

#### Inaccessible example

Color alone is used to indicate an error state. In this mockup, the only indication that the "Last name" field is in error is that the text color and border of the input field changed from black to red.

![Mockup of First name and Last name fields. The last name field is in error, but the only indication is a UI color change from black to red.](https://developer.salesforce.com/docs/media/141-error-indicated-by-color-only.png)

#### Improved example

In addition to the color changes, visible text under the error field signals that the field is in error.

![Mockup of First name and Last name fields. The last name field is in error, with a UI color change from black to red in addition to a text error "This field cannot be blank."](https://developer.salesforce.com/docs/media/141-error-indicated-by-color-and-text.png)

### Good/bad status

#### Inaccessible example

Color alone is used to differentiate between a "good" and "bad" status. For example, in this table mockup, energy utilization for City A is marked with a red circle to indicate high energy usage, but green for City B to indicate lower energy usage.

![Mockup of a table of Location and Energy Use by location. City A has a red circle beside it for "high" energy use, while City B has a green circle beside it for "low". Color alone is the only difference between the two.](https://developer.salesforce.com/docs/media/141-status-indicated-by-color-only.png)

#### Improved example

Instead of using colored circles alone to indicate the status, this example also adds visible text descriptions next to the colored status icon, such as "High" and "Low."

![Mockup of a table of Location and Energy Use by location. City A has a red circle beside it for "high" energy use along with the visible text label of High, while City B has a green circle beside it for "low" and a visible text label of Low. Color and a text caption are both used to indicate the energy use.](https://developer.salesforce.com/docs/media/141-status-indicated-by-color-and-text.png)

## Not a bug

- Link text styled with color alone (but without an underline) isn't a bug if the contrast ratio between the link text and surrounding text is at least 3:1.
- Link text styled with color alone (but without an underline) is also not a bug if the link text is **not** presented in-line with other text (for example, if it's in a table).
- If an alternative means of accessing the information provided by color exists, it's not a bug. For example, a table or paragraph contains the information.
- Red text that describes an error isn't a violation of 1.4.1 Use of Color. The text itself visually conveys the error, in addition to the color of the text.

## Techniques and bug fix recommendations

- Add another visual indicator besides color alone, such as icons or descriptive text, to convey information.
- Make sure link text contrasts at a ratio of at least 3:1 with surrounding text, or add another visual indicator such as underlining or bolding link text.
- The [WebAIM Link Contrast Checker](https://webaim.org/resources/linkcontrastchecker/) can help with choosing colors that contrast enough with both the background and surrounding text. See the following screenshots.

### Example paragraph with in-line link text

This mockup is a paragraph containing blue in-line link text that contrasts enough with the surrounding text and the background.

![Screenshot of example paragraph with in-line link text that properly contrasts](https://developer.salesforce.com/docs/media/141-inline-link-text-contrast.png)

### Comparing contrast levels with WebAIM contrast checker

The following screenshot shows the [WebAIM Link Contrast Checker](https://webaim.org/resources/linkcontrastchecker/) measuring the contrast between the link color, body text color, and background color.

- Link color: #3333FF
- Body text color: #000000
- Background color: #FFFFFF

![Screenshot of the WebAIM Link Contrast Checker that shows the link, body text, and background color contrast levels all passing](https://developer.salesforce.com/docs/media/141-webaim-link-contrast-checker.png)

The text and background colors all pass the minimum contrast ratios:

- Link and body text have a contrast ratio of 3.05:1 (passes 3:1 minimum)
- Link and background color have a contrast ratio of 6.86:1 (passes 4.5:1 minimum)
- Body text and background color have a contrast ratio of 21:1 (passes 4.5:1 minimum)

## Bug priority and impact levels

| **Impact level** | **Priority** | **Description** |
| ---------------- | ------------ | --------------- |
| Accessibility: Task Blocking | P1 | Color is the sole means of communicating information about the state or purpose of the UI, and there's no alternative way of accessing information portrayed by color alone. |

## Resources

- Success Criterion: [1.4.1 Use of Color](https://www.w3.org/WAI/WCAG22/Understanding/use-of-color.html)
- Deque University (requires login): [WCAG 2.2 Conformance Testing Methodology SC 1.4.1 Use of Color](https://dequeuniversity.com/class/wcag-2.2-conformance/wcag/a/wcag20a/1.4.1/)
- [WebAIM Link Contrast Checker](https://webaim.org/resources/linkcontrastchecker/)
