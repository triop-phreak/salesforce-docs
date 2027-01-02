---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2f7b32ce214fbf1d514c99d389436874c1574ee8b7e6619ba8a1963da5369102
title: 3.2.6 Consistent Help (A)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/dev-accessibility-stnd/a11y-engineering-standards/guides/326-consistent-help.md
canonical_url: https://developer.salesforce.com/docs/cross-cloud/accessibility-engineering-standards/guide/326-consistent-help.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 496c683cc333e91e82d984ffa82fbd55f7bed10d51954e6385570a8c125fad2b
---
# 3.2.6 Consistent Help (A)

This guide covers the requirements, testing protocol, and bug priority for Success Criterion (SC) 3.2.6 Consistent Help, which requires that help mechanisms repeated across pages appear in the same relative order compared to other repeated page content.

## Benefits

Success Criterion (SC) 3.2.6 Consistent Help primarily benefits users with cognitive disabilities, including those with attention disorders, memory impairments, or low literacy, who rely on being able to locate help in a predictable location. When a help mechanism such as a contact link, chat widget, or self-service support option appears in a consistent position relative to other repeated content, users can find it without searching the page from scratch each time.

Screen reader users also benefit. When help mechanisms appear in a stable position within the page's structural hierarchy, users navigating by landmark, by heading, or by Tab can build a reliable model of where to go when they need assistance. Users with motor impairments who use switch access or sequential navigation similarly benefit from not having to scan an unpredictable interface to locate support.

## Requirements

**note:** Although WCAG guidelines are applicable to mobile devices and desktop, these requirements and testing steps are mainly aimed at desktop environments.

### WCAG requirements

If a web page contains any of the following help mechanisms, and that mechanism is repeated across multiple pages within a set of web pages, it must appear in the same relative order on each page where it appears compared to other repeated page content:

- **Human contact details:** Phone number, email address, physical address
- **Human contact mechanism:** A link or form that connects the user to a support person
- **Self-help option:** FAQ, knowledge base, help center, documentation link
- **Fully automated contact mechanism:** Chatbot, virtual agent

"Same relative order" means the help mechanism must appear in the same position relative to other repeated content (such as the global header, footer, or navigation) across all pages. It does not require pixel-perfect placement, but the help mechanism must not move to a meaningfully different structural position from page to page.

**Notes:**

- This SC applies only when a help mechanism is repeated across multiple pages. A help resource that appears on a single dedicated support page is not subject to this SC.
- This SC governs the order of repeated help mechanisms, not their presence. A page that does not include a particular help mechanism is not in violation merely because another page in the same set includes it.
- Changes to the position of a help mechanism that are initiated by the user (for example, dragging a chat widget to a different position) do not constitute a failure of this SC.
- In-context help such as field-level help text, tooltip triggers, or `aria-describedby` annotations on form fields are not "help mechanisms" under this SC. They are per-field affordances, not repeated sitewide mechanisms.

### Salesforce Accessibility Standards

No additional requirements.

**note:** Salesforce Accessibility Standards are specific requirements that go beyond the WCAG guidelines, but are required at Salesforce, and bugs get filed against them if not met.

## Testing protocol

**note:** This SC requires testing across multiple pages, not a single page in isolation. We recommend testing at least three pages within scope.

1. Identify the help mechanism (for example, a chat widget, a "?" icon, or a "Contact Support" link).
2. **Visual check:** Verify the mechanism appears in the same relative visual position (for example, always in the global header) across pages. If the position differs meaningfully from page to page, it is a bug.
3. **Code/screen reader check:** Use Tab (with or without a screen reader) to verify it occupies the same relative position in the DOM/reading order (for example, always immediately after the primary navigation). If the DOM position differs from page to page, it is a bug.

## Example bugs

- An Experience Cloud site includes a "Contact Us" button. On the home page it appears at the top of the page inside the global header. On article and product pages it is placed at the bottom of the page in the footer. The relative order compared to the main content changes from page to page.
- A chat widget launcher is embedded in the upper-right corner of the page shell on standard record pages, but on report pages the widget is injected after the report content area, placing it later in both the visual layout and the DOM order.
- A "Call Support" phone number appears in the global footer as the first footer item on the home page, but as the last footer item on internal application pages.

## Not a bug

- A help mechanism that appears on only one page within a set does not need to be in any particular position; the SC only applies when the mechanism is repeated across multiple pages.
- A floating chat widget that the user has dragged to a new position on the screen is not a bug, because user-initiated changes in position are explicitly excluded from this SC.
- Different pages in a set offering different types of help (for example, one page has a chat option and another has a FAQ link) are not a failure of this SC, as long as any mechanism that does appear on multiple pages is consistently ordered.
- Field-level help text, `aria-describedby` tooltip annotations, and inline instructional copy are not "help mechanisms" under this SC and are not evaluated here.
- A help mechanism that is conditionally displayed (for example, only visible to admins) and absent from pages where that condition is not met is not a bug.
- Changes to layout caused purely by responsive reflow (for example, a desktop header link moving into a mobile hamburger menu) are not a bug, provided the mechanism is consistently placed within that mobile layout across pages.

## Techniques and bug fix recommendations

- For floating widgets (chatbots, help launchers), implement them as a single centralized component in the app shell layout (rather than injecting them at different DOM positions on each page template).
- In LWC-based applications, define a dedicated layout slot for help entry points in the shell component so that help mechanisms render in a consistent structural position regardless of which page component is loaded into the main content area.
- For Experience Cloud sites, use the same theme region or layout section for help components across all page templates. Avoid placing help components in the main content region on some templates and the header or footer region on others.
- For OmniScript flows, include help links in a consistent step template position (for example, as part of the standard step header or footer) rather than embedding them ad hoc within individual step content areas.

## Bug priority and impact levels

| **Impact level**              | **Priority** | **Description**                                                              |
| ----------------------------- | ------------ | ---------------------------------------------------------------------------- |
| Accessibility: Limited Impact | P3           | Help mechanisms are not located in a consistent place on all pages in a set. |

## Resources

- Success Criterion: [3.2.6 Consistent Help](https://www.w3.org/WAI/WCAG22/Understanding/consistent-help.html)
- Deque University (requires login): [SC 3.2.6 Consistent Help](https://dequeuniversity.com/class/wcag-2.2-conformance/wcag/a/wcag22a/3.2.6/)
