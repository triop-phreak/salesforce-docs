---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 217cdca2406dbf1a982b15d04fe36fefddcdc42d9df1646021a2389ff138b7fe
title: 1.4.4 Resize Text (AA)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/dev-accessibility-stnd/a11y-engineering-standards/guides/144-resize-text.md
canonical_url: https://developer.salesforce.com/docs/cross-cloud/accessibility-engineering-standards/guide/144-resize-text.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: fc9d5fbabe2641ec283c48b8c41b4c33e97fb82065fc32ac2ca3a7aac47ae97b
---
# 1.4.4 Resize Text (AA)

Success Criterion (SC) 1.4.4 Resize Text requires that users can resize text up to 200% without loss of information or functionality. This standard describes the requirements, how to test them, example bugs, and recommended fixes.

## Benefits

SC 1.4.4 Resize Text primarily benefits low vision users who need to increase the size of text content to be able to read it.

## Requirements

**note:** Although WCAG guidelines are applicable to mobile devices and desktop, these requirements and testing steps are mainly aimed at desktop environments.

### WCAG requirements

Users can resize text without assistive technology (such as a screen magnifier) up to 200% without loss of information or functionality.

Exceptions include:

- Video captions
- Images of text

**note:** Builders aren't an exception to this requirement.

### Salesforce Accessibility Standards

No additional requirements.

**note:** Salesforce Accessibility Standards are specific requirements that go beyond the WCAG guidelines, but are required at Salesforce, and bugs get filed against them if not met.

## Testing protocol

Different browsers can render content slightly differently, so we recommend testing Resize Text in at least two browsers (for example, Chrome and Firefox).

Desktop testing instructions:

1. Open two windows or tabs of the same browser and set the viewport sizes to 1366px wide and 768px high. There are many ways to do this. Examples include:
   - Install the Window Resizer plugin ([Chrome](https://chromewebstore.google.com/detail/window-resizer/kkelicaakdanhinjdeammmilcgefonfh), [Firefox](https://addons.mozilla.org/en-US/firefox/addon/window-resizer-webextension/)).
   - Install the [Web Developer plugin](https://chrispederick.com/work/web-developer/).
   - Visit [What is my browser window size](https://www.rapidtables.com/web/tools/window-size.html), [What's my viewport](https://whatismyviewport.com/), or [How Big Is My Browser?](https://howbigismybrowser.com/) and resize your browser window.
   - Open the inspector and simulate a mobile viewport ([Chrome](https://developer.chrome.com/docs/devtools/device-mode), [Firefox](https://firefox-source-docs.mozilla.org/devtools-user/responsive_design_mode/)).
2. Browser window 1: Open the page in Browser 1 with zoom set to 100%.
3. Browser window 2: Open the page in Browser 2, set the viewport size to 1366px width by 768px height with zoom set to 100%, and then zoom the page (with Ctrl+plus sign or Cmd+plus sign) up to 200%. Check the content at each incremental step of zoom provided by the browser.
4. Compare the content and functionality available in Browser 1 to Browser 2.
5. Verify that:

   - The text can be resized up to 200% of its original size.
   - When text is increased up to 200%, all content and functionality are available and not truncated, cut off, obscured, or lost.

   If content is truncated, cut off, or lost, it's a bug.

## Example bugs

At 150% or 200% magnification, for example, information on screen can get truncated within its container. When a picklist or dropdown is opened, the full text should be visible, but at higher zoom levels it can be cut off at the edge of the container instead.

![Mockup of a resized dropdown labeled "Procedure" with all options in the list truncated so the user cannot read the entire option.](https://developer.salesforce.com/docs/media/144-resized-dropdown-truncated-options.png)

## Not a bug

With Salesforce Tables, text is obscured and replaced by ellipses when resizing text or adjusting text spacing. This isn't considered a bug as long as users have the capability of wrapping text or expanding the column to display the full content of any cell. If no wrap or expand control is available, it's a bug.

Also see [Resizing Tables and Columns in the Developer documentation](https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/lightning-datatable.html?type=Develop).

## Techniques and bug fix recommendations

Depending on the implementation, possible fixes or design recommendations could include (but aren't limited to):

- See the [SLDS Grid blueprint](https://www.lightningdesignsystem.com/2e1ef8501/p/61d07d-grid) for instructions and guidelines on creating responsive layouts.
- Don't use the `overflow: hidden` CSS property.
- [Don't use code that prevents the user from resizing text](https://dequeuniversity.com/rules/axe/4.1/meta-viewport), such as `<meta name="viewport" content="user-scalable=no">`. Additionally, `maximum-scale` must not be less than 400%.
- Use responsive design that adapts to different screen sizes and font preferences, so information doesn't get cut off or obscured when resizing text.
- Use flexible containers and fluid grids so content reflows to fit different viewports and zoom levels.
- Consider making sticky headers and footers un-sticky at smaller viewport sizes.
- Consider hiding some content at smaller viewports. For example, a large navigation panel could move behind a hamburger menu or other show/hide controls.
- Make sure tooltips, popovers, and so on don't get truncated or cut off when a page resizes.
- Declare container dimensions in relative units (for example, ems or rems).
- When you use the `slds-truncate` class, resized text becomes cut off and appears with an ellipsis (...). When used with controls that display the full text, this is fine. But using the `slds-truncate` class on text alone that gets cut off is likely to result in a bug with this SC.

## Bug priority and impact levels

| **Impact level**                   | **Priority** | **Description**                                                              |
| ---------------------------------- | ------------ | ---------------------------------------------------------------------------- |
| Accessibility: Difficult to Finish | P2           | All Resize Text issues are currently classified under the same impact level. |

## Resources

- Success Criterion: [1.4.4 Resize Text](https://www.w3.org/WAI/WCAG22/Understanding/resize-text)
- Deque University (requires login): [WCAG 2.2 Conformance Testing Methodology 1.4.4.a Resize (200%)](https://dequeuniversity.com/class/wcag-2.2-conformance/wcag/aa/wcag20aa/1.4.4/1.4.4.a)
- [WCAG SC 1.4.4 Resize Text & 1.4.10 Reflow](https://yatil.net/blog/resize-text-reflow)
