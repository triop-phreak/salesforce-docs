---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: cb332ba0ee4f5ae6e8255d9dd772b9954a6863c80bd13c84bce88d8b9f5798dd
title: 3.2.3 Consistent Navigation (AA)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/dev-accessibility-stnd/a11y-engineering-standards/guides/323-consistent-navigation.md
canonical_url: https://developer.salesforce.com/docs/cross-cloud/accessibility-engineering-standards/guide/323-consistent-navigation.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8cfa6a4db184df553904e35aaf296bb57c010c7261cc37c7c00979c527c8e076
---
# 3.2.3 Consistent Navigation (AA)

This guide covers the requirements, testing protocol, and bug priority for Success Criterion (SC) 3.2.3 Consistent Navigation, which requires that navigation mechanisms repeated across pages appear in the same relative order each time.

## Benefits

Success Criterion (SC) 3.2.3 Consistent Navigation primarily benefits users with cognitive disabilities, low vision, and motor disabilities. Users who benefit most include people with cognitive impairments affecting memory and spatial reasoning, screen reader users who rely on consistent landmark and heading structure to navigate efficiently, low-vision users who use spatial memory to locate controls, and motor-impaired users for whom re-scanning a page to find a shifted control is costly.

When navigation mechanisms that repeat across pages appear in the same relative order, users can:

- Build a reliable mental model of where navigation controls will be, reducing the cognitive effort required to reorient on each new page
- Learn keyboard shortcuts and AT navigation strategies that work predictably across the product
- Trust that a control they found once will behave the same way in the same location elsewhere

## Requirements

**note:** Although WCAG guidelines are applicable to mobile devices and desktop, these requirements and testing steps are mainly aimed at desktop environments.

### WCAG requirements

Navigational mechanisms that are repeated on multiple pages within a set of pages must occur in the same relative order each time they are repeated, unless a change is initiated by the user.

Key points to remember:

- "Relative order" does not require that navigation be identical on every page. Other components may be inserted between navigation items, as long as the navigation items themselves appear in the same sequence relative to each other.
- "Set of pages" applies broadly across a product. Any pages that share the same navigation region, header, footer, sidebar, or repeated component pattern are in scope.
- "Initiated by the user" means a user can intentionally reorder or reorganize navigation (for example, pinning items or customizing a sidebar) without violating this SC.
- This SC covers navigation mechanisms, meaning: site nav, breadcrumbs, skip links, page-level action bars, repeated header/footer controls, and any other navigation control that appears in a repeated pattern across multiple pages.

This SC does not require that every page have the same navigation; it requires that whatever navigation appears on multiple pages is presented in a consistent relative order.

### Salesforce Accessibility Standards

No additional requirements.

**note:** Salesforce Accessibility Standards are specific requirements that go beyond the WCAG guidelines, but are required at Salesforce, and bugs get filed against them if not met.

## Best practices

When shipping a new page or component that includes navigation:

- Compare it against existing pages in the same product area. If the same nav appears elsewhere, match the order.
- If a navigation component changes state based on user context (for example, a menu that gains items after a user takes an action), the existing items should remain in their original relative positions. New items should be appended, not inserted in between existing ones.
- For multi-step flows, repeated controls (Back, Next, Cancel) should appear in a consistent position and order on every step.

**note:** Best practices are **strongly recommended** for new designs, features, or user stories, but bugs aren't filed against them.

## Testing protocol

Using a screen reader and browser DevTools:

1. Identify a navigation mechanism that repeats across multiple pages (examples: global nav bar, sidebar, page-level action bar, header/footer).
2. Navigate to pages where this mechanism appears.
3. On each page, confirm the relative order of the navigation items is the same. Pay attention to:

   - Are the same items present in the same sequence?
   - Is any item shifted to a different position compared to other pages?
   - Is any repeated navigation control present on one page but absent on another?

   If the relative order has changed or a repeated control is absent, it is a bug.

4. With a screen reader in browse/virtual cursor mode, navigate through the repeated component on both pages. If the reading order of the navigation items does not match, it is a bug.

## Example bugs

- Inconsistency in the navigation mechanism across pages in the same product is a bug. For example, navigation links appear in Home/Edit/Help order on one page but in Edit/Home/Help order on another page in the same product.

## Not a bug

- Navigation that changes order because the user explicitly customized it (for example, reordering pinned items in a sidebar or reorganizing a custom nav bar) is not a failure. This SC allows user-initiated reordering.
- A page that has different navigation than other pages is not automatically a failure. This SC applies to navigation mechanisms that are repeated. A page or set of pages that is functionally different may introduce a unique navigation pattern not present elsewhere, which is not a failure of 3.2.3.
- The relative order of navigation items changing because a user expanded a section or toggled a view is not a failure, as this is user-initiated.

## Techniques and bug fix recommendations

- Assess the pages or steps within a flow to make sure the nav item sequence is consistent across pages. When inconsistencies are found, align to the platform standard rather than creating a new local standard.

## Bug priority and impact levels

| **Impact level**                   | **Priority** | **Description**                                                                                                                                                                                                   |
| ---------------------------------- | ------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Accessibility: Difficult to Finish | P2           | A repeated navigation mechanism is present on some pages but absent on others, or is present but in a different relative order, making it unreliable for users who depend on it                                   |
| Accessibility: Limited Impact      | P3           | A repeated navigation mechanism has a minor inconsistency in labeling or visual presentation that does not affect its position or availability (for example, a Help link labeled differently on one page than on others) |

## Resources

- Success Criterion: [3.2.3 Consistent Navigation](https://www.w3.org/WAI/WCAG22/Understanding/consistent-navigation.html)
- SLDS: [Modal component](https://www.lightningdesignsystem.com/2e1ef8501/p/01c12a-modals)
- SLDS: [Button component](https://www.lightningdesignsystem.com/2e1ef8501/p/7733f8-buttons/b/74d5d4)
