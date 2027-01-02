---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d7f3890deee95b742cffd84414519fd9c18e2da7927ee11d7f7e061df2202749
title: 2.4.1 Bypass Blocks (A)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/dev-accessibility-stnd/a11y-engineering-standards/guides/241-bypass-blocks.md
canonical_url: https://developer.salesforce.com/docs/cross-cloud/accessibility-engineering-standards/guide/241-bypass-blocks.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 15c22114318390fe947eb0170604ea65ba8243c075dd59c2aa176340287e4187
---
# 2.4.1 Bypass Blocks (A)

Success Criterion (SC) 2.4.1 Bypass Blocks requires a way to skip past content that repeats across pages, such as navigation sections, so keyboard users don't have to tab through it on every page. At Salesforce, this means including skip links.

## Benefits

Bypass blocks and skip links allow users to skip keyboard focus over large pieces of content that repeats across pages, such as navigation sections appearing at the top of every page. Users who rely on the keyboard alone for interacting with digital content benefit most from success criterion (SC) 2.4.1 Bypass Blocks. The populations who benefit most from this SC include sighted users with motor impairments who can't use a mouse and primarily rely on the keyboard to navigate, and screen reader users who also rely on the keyboard.

## Requirements

**note:** Although WCAG guidelines apply to mobile devices and desktop, these requirements and testing steps are mainly aimed at desktop environments.

### WCAG requirements

A mechanism (skip links, headings, semantic HTML regions) is available to bypass blocks of content that are repeated on multiple web pages. This most likely means repeated navigation sections, such as at the top of the page or on the left sidebar, but could potentially mean other repeated content as well depending on the design.

### Salesforce Accessibility Standards

Skip links must be included that allow users to skip past content that repeats across pages, such as navigation sections. Headings or semantic regions are important for screen reader users, but exclude sighted keyboard-only users.

#### Salesforce-specific example

In the Salesforce core environment, if you start tabbing through interactive page content, you'll first encounter two skip links: "Skip to Navigation" and "Skip to Main Content." Skip to Navigation takes keyboard focus past the search bar, favorites list, Setup, etc., and directly to the navigation. Skip to Main Content takes keyboard focus past the navigation and right to the main content of this page.

These are examples of meeting SC 2.4.1 Bypass Blocks, as this content is repeated on every page, and these controls give keyboard users an easy way to bypass them and get to where they need to go.

**note:** Salesforce Accessibility Standards are specific requirements that go beyond the WCAG guidelines. Salesforce requires them, and bugs are filed against them if they aren't met.

## Best practices

- If a single web page has blocks of text that are repeated **within a single page** (rather than across multiple pages), or particularly large blocks of content (like a long list of links), it can be helpful to provide a skip link or other means to skip over them.
- Skip links for navigation sections should ideally be within the first few focusable items on the page.
- Provide skip links to skip past sections within a page that would require excessive amounts of tabbing to get past. Two examples of this in the Salesforce core environment include:
  - "Skip Feed" link in Chatter
    ![Screenshot of skip feed link in Chatter](https://developer.salesforce.com/docs/media/241-skip-feed-link-chatter.png)
  - "Skip to the bottom of the activity timeline" link in the activity timeline
    ![Screenshot of skip link in activity timeline](https://developer.salesforce.com/docs/media/241-skip-link-activity-timeline.png)

**note:** Best practices are **strongly recommended** for new designs, features, or user stories, but bugs aren't filed against them.

## Testing protocol

1. Open the page and look for blocks of content that repeat across pages, such as navigation.
2. Press the keyboard Tab key to tab through content.
3. Verify that there is a skip link or skip links (for example, "Skip to Navigation" or "Skip to Main Content"). Activate it to make sure it works and focus correctly skips over the repeated content. If there is no skip link, or if the skip link doesn't move focus to the correct place, it's a bug.

## Example bugs

- There is no method to bypass content that repeats across multiple pages (such as navigation links).
- There is a skip link, but it doesn't move keyboard focus as expected, or doesn't move focus to the correct place.

## Not a bug

- Skip links don't need to be visually present on page load, and can be hidden until the user begins tabbing through interactive content and reaches that link in the tab order.
- It isn't a bug if there are no landmarks on a page.

## Techniques and bug fix recommendations

- Add skip links to the page to bypass repeated content (for example, navigation).
- Make sure the skip links work and move focus to the expected place on the page.

## Bug priority and impact levels

| **Impact level**              | **Priority** | **Description**                                                     |
| ----------------------------- | ------------ | ------------------------------------------------------------------- |
| Accessibility: Limited Impact | P3           | Skip navigation is either missing or is present, but does not work. |

## Resources

- Success Criterion: [2.4.1 Bypass Blocks](https://www.w3.org/WAI/WCAG22/Understanding/bypass-blocks.html)
- Deque University (requires login): [WCAG 2.2 Conformance Testing Methodology SC 2.4.1 Bypass Blocks](https://dequeuniversity.com/class/wcag-conformance/interpreting/wcag/a/2.4.1/)
- [WebAIM: Skip Navigation Links](https://webaim.org/techniques/skipnav/)
