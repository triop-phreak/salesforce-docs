---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1f7511cb4108b06af9b084963d281bb32d4c3c29848985d13dc0f6c1c24c7bed
title: 2.4.5 Multiple Ways (AA)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/dev-accessibility-stnd/a11y-engineering-standards/guides/245-multiple-ways.md
canonical_url: https://developer.salesforce.com/docs/cross-cloud/accessibility-engineering-standards/guide/245-multiple-ways.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9f6e18eb80d9b5ac1eb6d3563ff54f7ec4f28abd97007e282557c583e5e4645a
---
# 2.4.5 Multiple Ways (AA)

More than one way must be provided for users to locate a web page within a set of web pages, such as search and a list of navigation links. This guide covers the benefits, requirements, testing protocol, and bug fix recommendations for Success Criterion (SC) 2.4.5 Multiple Ways.

## Benefits

SC 2.4.5 Multiple Ways benefits multiple user groups including users of various assistive technologies such as screen readers and dictation software, and users with cognitive disabilities or learning disabilities. Different people benefit from different methods of navigating content online, and having multiple ways to do so (such as search and a list of navigation links) helps people consume information in the way that's best or most comfortable for them.

## Requirements

**note:** Although WCAG guidelines are applicable to mobile devices and desktop, these requirements and testing steps are mainly aimed at desktop environments.

### WCAG requirements

More than one way must be provided for users to locate a web page within a set of web pages.

Examples of ways to navigate include:

- Links between pages
- Navigation menus
- Site search
- Site map (usually its own separate page; uncommon in Salesforce)
- Table of contents (often found at the top of a page)
- List of related pages (often found in the footer)

**Exceptions:**

- If a web page is the result of, or a step in, a process, it's exempt from this SC. For example, if the user is transferring money between accounts, the "Transfer Successful" page can only be accessed by going through the transfer process.
- Single-page applications or (usually smaller) sites where the homepage acts as the sole directory

### Salesforce Accessibility Standards

No additional requirements.

**note:** Salesforce Accessibility Standards are specific requirements that go beyond the WCAG guidelines, but are required at Salesforce, and bugs get filed against them if not met.

## Testing protocol

**note:** In Salesforce Core, functionality will typically pass this SC, as there is a global search and navigation throughout the system. Make sure the search functionality can lead to that page.

1. Verify that the site's navigation architecture (for example, menus, search, footer links) provides at least two paths to reach any non-process page, which can include:

   - Links between pages
   - Navigation menus
   - Site search
   - Site map
   - Table of contents
   - List of related pages

   If fewer than two of the above navigation methods are available to reach a page, and the page isn't part of a process, it's a bug.

## Example bugs

- A commerce site provides search and navigation menus, but not all pages are included within the search results and navigation menus.

## Not a bug

- It's not a bug if a page doesn't include multiple ways of navigation BUT is part of a multi-step process.

## Techniques and bug fix recommendations

- Provide multiple ways to navigate content (two or more).

## Bug priority and impact levels

| **Impact level**              | **Priority** | **Description**                                              |
| ----------------------------- | ------------ | ------------------------------------------------------------ |
| Accessibility: Limited Impact | P3           | Multiple methods of navigation are not provided for content. |

## Resources

- Success Criterion: [2.4.5 Multiple Ways](https://www.w3.org/WAI/WCAG22/Understanding/multiple-ways.html)
- Deque University (requires login): [WCAG 2.2 Conformance Testing Methodology SC 2.4.5 Multiple Ways](https://dequeuniversity.com/class/wcag-2.2-conformance/wcag/aa/wcag20aa/2.4.5/)
