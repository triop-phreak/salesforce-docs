---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 70e636f8ce90388a434e3d6f23e6932375a8fc6e12754d4523a5d07b763e2cfd
title: 1.3.2 Meaningful Sequence (A)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/dev-accessibility-stnd/a11y-engineering-standards/guides/132-meaningful-sequence.md
canonical_url: https://developer.salesforce.com/docs/cross-cloud/accessibility-engineering-standards/guide/132-meaningful-sequence.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d173ee32725ae5bbe3bc9d1b35dcbef4380e2559cfedc65db126c0a9cb4e492f
---
# 1.3.2 Meaningful Sequence (A)

Success Criterion (SC) 1.3.2 Meaningful Sequence requires that assistive technologies, such as screen readers, present content in an order that makes sense. This page describes the benefits, requirements, testing steps, example bugs, and fix recommendations.

## Benefits

SC 1.3.2 Meaningful Sequence primarily benefits people with visual disabilities who use screen readers. Screen readers present a page's content in the order it's written in the code. If special styling, such as CSS positioning or JavaScript, changes the visual layout but the code order stays the same, the screen reader might read content in an order that doesn't make sense. The meaning presented by the reading order must match the visual meaning, or at the very least, the content must still make sense when presented linearly.

A good rule of thumb for Meaningful Sequence: If you turned the entire webpage into a single-column Word document, would the content still make sense?

## Requirements

**note:** Although WCAG guidelines apply to mobile devices and desktop, these requirements and testing steps are mainly aimed at desktop environments.

### WCAG requirements

When the sequence in which content is presented affects its meaning, a correct reading sequence can be programmatically determined. In other words, assistive technologies, such as screen readers, must be able to present content to users in an order that makes sense.

### Salesforce Accessibility Standards

No additional requirements.

**note:** Salesforce Accessibility Standards are specific requirements that go beyond the WCAG guidelines. Salesforce requires them, and bugs are filed against them if they aren't met.

## Testing protocol

When testing, look for places where a mismatch between the visual and programmatic order of content breaks meaning for screen reader users. Simple reordering, such as visually swapping the order of a logo and a hamburger menu, isn't always a bug if the sequence still makes sense.

### Screen reader method (recommended)

1. Enable a screen reader.
2. Navigate through the content of the page.
3. Make sure that the visual presentation and the linear (screen reader) presentation of the page both present similar meaning.

### Disabling CSS method

1. Open the page in two different tabs.
2. In one of the tabs, disable CSS by using one of these methods:
   - Use a bookmarklet such as the [Disable CSS bookmarklet](https://simonwillison.net/2002/Sep/11/disableCSSBookmarklet/).
   - In Firefox:
     1. In the top menus, go to View and then Page Style.
     2. Select No Style.
   - In Chrome DevTools:
     1. Open Chrome DevTools by right-clicking anywhere on the page and selecting Inspect, or by pressing F12.
     2. In Chrome DevTools, go to the Elements tab. Locate the `<head>` section, right-click the `<style>` tags or `<link rel="stylesheet">` tags, and select Delete element.
3. Compare the two tabs to make sure that the reading order in the CSS-disabled tab still makes sense.

**Note about the shadow DOM:** In Lightning Web Components (LWC), CSS is often encapsulated. Disabling CSS globally might not reveal the true flat order of nested components. As a secondary quick test, it can be helpful to tab through interactive components. This method is generally used to test [2.4.3 Focus Order](https://developer.salesforce.com/docs/cross-cloud/accessibility-engineering-standards/guide/243-focus-order.md). However, if the tab order makes sense visually rather than jumping around the screen unpredictably, it's also a good proxy for testing Meaningful Sequence.

## Example bugs

| **Situation** | **Why it's a bug** |
| ------------- | ------------------ |
| A page includes a series of five paragraphs with instructions that must be followed in order. Step 3 was added to the end of the page's HTML after the original page was published, and CSS was used to reposition it so it visually shows up as step 3 rather than as the last instruction. | The programmatic reading order (1, 2, 4, 5, 3) contradicts the visual order. This forces screen reader users to read instructions out of order, leading to potential user error. |
| A developer uses `position: absolute` to move a "Submit" button to the bottom of a long legal disclaimer for sighted users. In the DOM, the button sits at the very top of the page. | A screen reader user encounters the "Submit" button in the DOM before they encounter the terms and conditions they're supposed to be agreeing to. They might miss the chance to review the terms entirely before submitting. |

## Not a bug

If the programmatic reading order doesn't match the visual order exactly, it's not necessarily a bug as long as the programmatic reading order still makes sense. Examples that aren't bugs include:

| **Situation** | **Why it's not a bug** |
| ------------- | ---------------------- |
| On desktop, a navigation menu might be on the left and the logo on the right. On mobile, the developer uses CSS Flexbox (`flex-direction: row-reverse`) to swap them so the logo is on the left. Screen readers read the navigation menu first on both platforms even though the visual presentation changes. | As long as the order still makes sense, for example, Logo then Navigation, or Navigation then Logo, the sequence is still considered meaningful even if it doesn't match the visual order exactly. |
| A "Back to Top" button is visually located at the bottom right of the screen, but in the HTML code, it sits right after the `<footer>`. | This situation is frequently discussed under [Focus Order (2.4.3)](https://developer.salesforce.com/docs/cross-cloud/accessibility-engineering-standards/guide/243-focus-order.md). However, it satisfies the requirements for Meaningful Sequence because the "Back to Top" button is logically at the end of the content. Even though the button "floats" over the text, a logical programmatic placement is at the end of the content. |
| An online assessment platform reshuffles the order of multiple-choice answers every time the page loads to prevent cheating. | The relationship between the questions and answers is still intact because the order of the multiple choices is understandable regardless of order. The only time it could become a bug is if a "None of the above" or "All of the above" choice gets randomized and doesn't appear at the end. |

## Techniques and bug fix recommendations

- Make sure the visual reading order and programmatic reading order match wherever possible.
- When the visual and programmatic reading order can't match, make sure that the programmatic sequence is still meaningful for users.
- For dynamic content, if you change the visual position of an element, you should almost always change its position in the HTML/DOM rather than using CSS to move it.
- Avoid absolute positioning for content.
- When adding content to the page, such as an error message or tooltip, use JavaScript to insert that content into the DOM in the appropriate place. Usually, this place is right after the control that triggers it, so screen reader users navigating the DOM encounter it next.

## Bug priority and impact levels

| **Impact level** | **Priority** | **Description** |
| ---------------- | ------------ | --------------- |
| Accessibility: Difficult to Finish | P2 | The programmatic order and the visual order don't match in a way that breaks the meaning of the content for screen reader or other assistive technology users. |

## Resources

- Success Criterion: [1.3.2 Meaningful Sequence](https://www.w3.org/WAI/WCAG22/Understanding/meaningful-sequence.html)
- Deque University (requires login): [WCAG 2.2 Conformance Testing Methodology SC 1.3.2 Meaningful Sequence](https://dequeuniversity.com/class/wcag-conformance/interpreting/wcag/a/1.3.2/)
