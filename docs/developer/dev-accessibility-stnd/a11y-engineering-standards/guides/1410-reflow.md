---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 21ace94e54b8447c1812d0715e4b472a8640fdc1dbc4be4304d185430b961898
title: 1.4.10 Reflow (AA)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/dev-accessibility-stnd/a11y-engineering-standards/guides/1410-reflow.md
canonical_url: https://developer.salesforce.com/docs/cross-cloud/accessibility-engineering-standards/guide/1410-reflow.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d16685d36ebe73517cb31559517ed4dc3bdbb0b9851ecd64bd32e5647a31d1d2
---
# 1.4.10 Reflow (AA)

Success Criterion (SC) 1.4.10 Reflow requires responsive designs that present content without loss of information or functionality and without scrolling in two dimensions. This standard describes the requirements, how to test them, example bugs, and recommended fixes.

## Benefits

SC 1.4.10 Reflow covers reflow and responsive design. This benefits low vision users who need to increase the size of content to be able to perceive it. It also helps users with limited dexterity who find it difficult or impossible to scroll in multiple directions at once, and users with cognitive disabilities who can't absorb or retain information while scrolling in two dimensions.

## Requirements

**note:** Although WCAG guidelines are applicable to mobile devices and desktop, these requirements and testing steps are mainly aimed at desktop environments.

### WCAG requirements

Essentially, this SC requires designs to be responsive. Content can be presented without loss of information or functionality, and without requiring scrolling in two dimensions for:

| **Type of content**            | **Size of viewport** | **Equivalent size at 200% zoom**               | **Equivalent size at 400% zoom**                |
| ------------------------------ | -------------------- | ---------------------------------------------- | ----------------------------------------------- |
| Vertically scrolling content   | 320 CSS pixels       | Viewport width of 640 CSS pixels at 200% zoom  | Viewport width of 1280 CSS pixels at 400% zoom  |
| Horizontally scrolling content | 256 CSS pixels       | Viewport height of 512 CSS pixels at 200% zoom | Viewport height of 1024 CSS pixels at 400% zoom |

In other words:

- If vertically scrolling content is set to a width equivalent of 320 CSS pixels, content must reflow without requiring horizontal scrolling.
- If horizontally scrolling content is set to a height equivalent of 256 CSS pixels, content must reflow without requiring vertical scrolling.

Exceptions include content that requires a two-dimensional layout to preserve meaning, such as:

- Maps
- Large diagrams and charts
- Videos
- Games
- Images
- Large data tables
- Spreadsheets
- Interfaces where it's necessary to keep toolbars or multiple essential panels in view while **manipulating content** (not just viewing), such as builders

Elements that **aren't exceptions** include:

- Any page that is view-only and not a builder (for example a view-only version of a page that can also become a builder in an edit mode)

### Salesforce Accessibility Standards

No additional requirements.

**note:** Salesforce Accessibility Standards are specific requirements that go beyond the WCAG guidelines, but are required at Salesforce, and bugs get filed against them if not met.

## Testing protocol

Different browsers can render content slightly differently, so we recommend testing Reflow in at least two browsers (for example, Chrome and Firefox).

Desktop testing instructions:

1. Open the page in a browser. Make sure the page is displaying with no zoom, no magnification, and no user-supplied CSS features.
2. Resize the browser viewport to one of the following (all are equivalent to 320px width at 100% zoom):

   **note:** Resize the viewport while at 100% zoom before applying 200% or 400% zoom.

   - 320px width by 256px height at 100% zoom
   - 640px width by 512px height at 100%, then zoom to 200%
   - 1280px width by 1024px height at 100%, then zoom to 400%

   Examples of ways to resize the viewport include:

   - Install the Window Resizer plugin ([Chrome](https://chromewebstore.google.com/detail/window-resizer/kkelicaakdanhinjdeammmilcgefonfh), [Firefox](https://addons.mozilla.org/en-US/firefox/addon/window-resizer-webextension/)).
   - Install the [Web Developer plugin](https://chrispederick.com/work/web-developer/).
   - Visit [What is my browser window size](https://www.rapidtables.com/web/tools/window-size.html), [What's my viewport](https://whatismyviewport.com/), or [How Big Is My Browser?](https://howbigismybrowser.com/) and resize your browser window.
   - Open the inspector and simulate a mobile viewport ([Chrome](https://developer.chrome.com/docs/devtools/device-mode), [Firefox](https://firefox-source-docs.mozilla.org/devtools-user/responsive_design_mode/)).

3. Confirm that all content is accessible without scrolling in more than one direction at a time. If scrolling in more than one direction is required to access content, it's a bug.
4. Also test SC [2.4.11 Focus Not Obscured (Minimum) (AA)](https://developer.salesforce.com/docs/cross-cloud/accessibility-engineering-standards/guide/2411-focus-not-obscured-minimum.md) in the zoomed-in state.

## Example bugs

In this example screenshot, when the content is resized, content doesn't reflow. Because of this, content has gotten cut off from the viewport and horizontal scrolling is required to view all information on the page.

![zoomed image of Salesforce that does not reflow, with content being cut off](https://developer.salesforce.com/docs/media/1410-zoomed-content-cut-off-without-reflow.png)

## Not a bug

- If a horizontal scrollbar appears, but all meaningful content is still accessible within the viewport and the user doesn't have to scroll horizontally to view it
- If a carousel or slider on a page scrolls horizontally (each individual card must still fit horizontally within the viewport)
- If information becomes hidden at certain viewports behind an accessible control (such as a hamburger menu)

## Techniques and bug fix recommendations

Depending on the implementation, possible fixes or design recommendations could include (but aren't limited to):

- See the [SLDS Grid blueprint](https://www.lightningdesignsystem.com/2e1ef8501/p/61d07d-grid) for instructions and guidelines on creating responsive layouts.
- Don't use the `overflow: hidden` CSS property.
- [Don't use code that prevents the user from resizing text](https://dequeuniversity.com/rules/axe/4.1/meta-viewport), such as `<meta name="viewport" content="user-scalable=no">`. Additionally, `maximum-scale` must not be less than 400%.
- Use responsive design that adapts to different screen sizes and font preferences, so information doesn't get cut off or obscured when resizing text.
- Use flexible containers and fluid grids so content reflows to fit different viewports and zoom levels. The WCAG working group considers the following techniques sufficient to meet this criterion:
  - [Using CSS Flexbox to reflow content](https://www.w3.org/WAI/WCAG22/Techniques/css/C31)
  - [Using media queries and grid CSS to reflow columns](https://www.w3.org/WAI/WCAG22/Techniques/css/C32)
- Consider making sticky headers and footers un-sticky at smaller viewport sizes.
- Consider hiding some content at smaller viewports. For example, a large navigation panel could move behind a hamburger menu or other show/hide controls.
- Make sure tooltips, popovers, and so on don't get truncated or cut off when a page resizes.
- Declare container dimensions in relative units (for example, ems or rems).

## Bug priority and impact levels

| **Impact level**                   | **Priority** | **Description**                                                           |
| ---------------------------------- | ------------ | ------------------------------------------------------------------------- |
| Accessibility: Difficult to Finish | P2           | Other Reflow issues are currently classified under the same impact level. |
| Accessibility: Limited Impact      | P3           | Focus is obscured behind another element when zoomed in at 400%.          |

## Resources

- Success Criterion: [1.4.10 Reflow](https://www.w3.org/WAI/WCAG22/Understanding/reflow.html)
- Deque University (requires login): [WCAG 2.2 Conformance Testing Methodology SC 1.4.10 Reflow](https://dequeuniversity.com/class/wcag-2.2-conformance/wcag/aa/wcag21aa/1.4.10/)
- [WCAG SC 1.4.4 Resize Text & 1.4.10 Reflow](https://yatil.net/blog/resize-text-reflow)
- [Effective Reflow/Responsiveness Design for more Accessible Websites](https://blogs.ed.ac.uk/website-communications/effective-reflow-responsiveness-design-for-more-accessible-websites/)
- [What Does Responsive Web Design Have to do with Accessibility?](https://www.levelaccess.com/blog/what-does-responsive-web-design-have-to-do-with-accessibility/)
- [Content reflows even when zoomed or enlarged](https://marcom.wwu.edu/accessibility/guide/content-reflows-even-when-zoomed-or-enlarged) (Western Washington University)
