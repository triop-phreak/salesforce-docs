---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b579f0eb4a8b0fe18fe9383d4169798b64e95bc5d5f845bac620f456e18c7e05
title: 1.4.12 Text Spacing (AA)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/dev-accessibility-stnd/a11y-engineering-standards/guides/1412-text-spacing.md
canonical_url: https://developer.salesforce.com/docs/cross-cloud/accessibility-engineering-standards/guide/1412-text-spacing.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1e3ea19c7496e11a5f0c4c2d0a93c0a81ddb0970245dd1bc5da685bdf2ad660a
---
# 1.4.12 Text Spacing (AA)

Success Criterion (SC) 1.4.12 Text Spacing requires that no content or functionality is lost when users increase line, paragraph, letter, and word spacing. This standard describes the requirements, how to test them, example bugs, and recommended fixes.

## Benefits

SC 1.4.12 Text Spacing requires that users are able to adjust the spacing between words, letters, and paragraphs without content being lost or cut off. The users who benefit most from this SC include people with reading disabilities such as dyslexia, who often adjust (or use tools that adjust) the CSS spacing of web content.

## Requirements

**note:** Although WCAG guidelines are applicable to mobile devices and desktop, these requirements and testing steps are mainly aimed at desktop environments.

### WCAG requirements

No loss of content or functionality occurs by setting all of the following:

- Line height (line spacing) to at least 1.5 times the font size
- Spacing following paragraphs to at least 2 times the font size
- Letter spacing (tracking) to at least 0.12 times the font size
- Word spacing to at least 0.16 times the font size

**Exceptions:**

- Languages and scripts that don't make use of one or more of these text style properties can still pass this SC if they use only the properties that exist for that combination of language and script. An example is Japanese, which doesn't use spacing following paragraphs.
- Video captions embedded directly into the video frame
- Images of text
- Options inside a native HTML select dropdown or datalist dropdown

### Salesforce Accessibility Standards

The spacing between letters, words, lines of text, and paragraphs must be adjustable by the user to the above spacing guidelines. This ability should not be blocked.

**note:** Salesforce Accessibility Standards are specific requirements that go beyond the WCAG guidelines, but are required at Salesforce, and bugs get filed against them if not met.

## Testing protocol

1. Make sure the [Text Spacing Bookmarklet](https://dylanb.github.io/bookmarklets.html) is installed on your browser's bookmarks bar.
2. Go to the page you want to test.
3. Activate the Text Spacing bookmarklet and confirm visually that the page's content has responded by increasing the page's spacing.
4. Visually inspect the content of the page to make sure no content is cut off, overlapping, or missing once the spacing has been adjusted.

**note:** Salesforce disables many accessibility testing bookmarklets that alter the page's DOM, but the Text Spacing bookmarklet currently works (unless there are iframes) because it doesn't alter the DOM, only the page's CSS.

### How to test content within iframes on the page

If there's content on the page in iframes that doesn't originate from the same domain as the page, the bookmarklet can't modify the text spacing due to known browser security limitations called the Same-Origin Policy.

To test the content of an iframe, try these steps in order:

1. Run the Text Spacing bookmarklet on the page normally.
2. If that doesn't modify the spacing of the iframe content, right-click the frame and select View Frame Source. Then, paste the source's URL into your browser.
3. If the iframe content doesn't load by entering the URL directly, manipulate the CSS directly in the inspector or developer tools:
   1. Inspect the iframe that you want to test.
   2. In the developer tools, adjust the CSS as follows:
      ```css
      body {
        margin-bottom: 2em;
        line-height: 1.5;
        letter-spacing: 0.12em;
        word-spacing: 0.16em;
      }
      ```

### Screenshot example before adjusting text spacing

This image shows text before adjusting the spacing.

![This image shows text before adjusting the spacing.](https://developer.salesforce.com/docs/media/1412-text-spacing-before.png)

### Screenshot example after adjusting text spacing

This is the same screen with text spacing adjusted using the bookmarklet.

![This is the same screen with text spacing adjusted using the bookmarklet.](https://developer.salesforce.com/docs/media/1412-text-spacing-after.png)

## Example bugs

- Content is cut off, lost, overlapping, or hidden behind other content when adjusting text spacing.
- Users can't adjust the spacing between words, letters, lines of text, or paragraphs.

## Not a bug

- This SC doesn't require page authors or developers to provide a method of adjusting text spacing. It only requires that the text can be adjusted by the user, and that when it is, content isn't lost.
- If iframe content doesn't come from the same origin as the rest of the page, browser security limitations prevent bookmarklets from modifying iframe CSS. If this is the case, it's a security exception to this SC and shouldn't be marked as a bug unless you've tested the spacing adjustment in other ways.

## Techniques and bug fix recommendations

- Make sure containers resize properly and text doesn't overlap when the user sets text spacing style properties.
- Make sure the text spacing of all content, including iframes, can be manipulated by the user.

## Bug priority and impact levels

| **Impact level**                   | **Priority** | **Description**                                                                                           |
| ---------------------------------- | ------------ | --------------------------------------------------------------------------------------------------------- |
| Accessibility: Difficult to Finish | P2           | Information is cut off after changes to, or setting of, style properties such as line-height and spacing. |
| Accessibility: Limited Impact      | P3           | User is unable to override text spacing.                                                                  |

## Resources

- Success Criterion: [1.4.12 Text Spacing](https://www.w3.org/WAI/WCAG22/Understanding/text-spacing.html)
- Deque University (requires login): [WCAG 2.2 Conformance Testing Methodology SC 1.4.12 Text Spacing](https://dequeuniversity.com/class/wcag-conformance/interpreting/wcag/aa/wcag21aa/1.4.12/)
