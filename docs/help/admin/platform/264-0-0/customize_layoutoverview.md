---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cdd1ba923b6cd74384a7dd8f0cb9a678ccaac3d9ab4e1060cef11ad0f359d39e
title: Ways to Control User Access to Fields
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/customize_layoutoverview.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.customize_layoutoverview.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f00c02f635eaf52b11e817a7db11a1ab543e954c53b37df1595f35bc92cbde35
description: Use field-level security to control user access to fields. Use page layouts to control the layout and organization of detail and edit pages in Salesforce, the Self-Service Portal, and the Salesforce Customer Portal.
products:
  - Salesforce Platform
  - Security
release: "264"
---
# Ways to Control User Access to Fields

Use field-level security to control user access to fields. Use page layouts to control the layout and organization of detail and edit pages in Salesforce, the Self-Service Portal, and the Salesforce Customer Portal.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Page layouts and search layouts available in: <strong>All</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Field-level security available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, <strong>Developer</strong>, and <strong>Database.com</strong> Editions</td></tr></tbody></table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/images/icon_important.png)

Important When you use page layouts to hide fields from detail and edit pages, users can still see these fields via reports, search results, list views, and the API. To restrict field access, use field-level security. Search doesn’t return results for records with fields protected by field level security. In some rare situations, when search terms match field values protected by field-level security, the associated records are returned but without the protected fields and their values.

Don’t use page layouts to secure data. For example, removing the Edit button from a page layout doesn’t prevent users from using inline editing. To prevent users from editing data, use sharing rules, field-level security, page layout field properties, validation rules, object permissions, and Visualforce pages.

## Field-Level Security

- Restrict users’ access to view and edit fields. For example, restrict access in reports, search results, list views, related lists, email, and mail merge templates, custom links, Connect Offline. Also restrict API access and when synchronizing data or importing personal data.
- Override less-restrictive field access settings in page layouts and mini page layouts. For example, if a page layout requires a field that’s read-only in field-level security settings, the field remains read-only for the user.
- Override less-restrictive field settings in search layouts. For example, if a field is visible in the search layout but hidden via field-level security settings, the field remains hidden.

## Page Layouts

- Control the layout and organization of detail and edit pages.
- Control which fields, related lists, and custom links users see, on detail and edit pages only.
- Control which standard and custom buttons display on detail pages and related lists.
- Determine whether fields are visible, read only, or required, on detail and edit pages only.
- Determine the fields that users can import data into.
- In Personal, Contact Manager, Group, and Professional Editions, page layouts control which fields users can access in:
    - related lists and list views
    - reports
    - Connect Offline
    - email and mail merge templates
    - custom linksPage layouts also control field access when synchronizing data.
- In Professional, Enterprise, Unlimited, Performance, and Developer Editions, determine aspects of mini page layouts, including:
    - record type
    - profile associations
    - related lists
    - fields and field access settingsThe visible fields and related lists of the mini page layout can be further customized. But other items inherited from the associated page layout can’t be changed on the mini page layout. Mini page layouts display selected fields and related lists of records in the mini view of the console.

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/images/icon_tip.png)

Tip To automatically add a field to all page layouts and make it visible and required everywhere regardless of field-level security, make it a universally required field.

#### See Also

- [Page Layouts](https://help.salesforce.com/s/articleView?id=platform.customize_layout.htm&release=264.0.0&type=5 "Page layouts control the layout and organization of buttons, fields, s-controls, Visualforce, custom links, and related lists on object record pages. They also help determine which fields are visible, read only, and required. Use page layouts to customize the content of record pages for your users.")
- [Customize Search Layouts to Show Results Users Want](https://help.salesforce.com/s/articleView?id=ai.customizing_search_layouts.htm&type=5&language=en_US)