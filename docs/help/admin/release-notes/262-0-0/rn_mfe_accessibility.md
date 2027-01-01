---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9e02aacd33bac2cbb7072967f268ab8217f8863e462776404a21c71320ebcf35
title: Navigate MFE Widgets with Keyboard and Screen Readers (Developer Preview)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_mfe_accessibility.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_mfe_accessibility.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2c86337bc111c8ee2a7f574375f54e0dd3c5eab1add08b7971e7511ca2eba492
description: Embedded MFE widgets support keyboard navigation and screen readers using standard browser controls. Users tab into and through widget content without additional host-side development.
products:
  - Cross Cloud
release: "262"
---
# Navigate MFE Widgets with Keyboard and Screen Readers (Developer Preview)

Embedded MFE widgets support keyboard navigation and screen readers using standard browser controls. Users tab into and through widget content without additional host-side development.

**Where:** This change applies to Lightning Experience, Experience Builder sites, and Experience Cloud LWR sites in all editions.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-262-0-0-production-enus/e945111b-3e0a-4011-accc-d5949363bfcc/images/icon_note.png)

Note The Dev Channel provides access to features that are not generally available and have been designated as pilot, beta, limited release, or developer preview. Their use is at the Customer's sole discretion and is subject to the Beta Services Terms at [Agreements - Salesforce.com](https://www.salesforce.com/company/legal/).

**How:** Set a descriptive `title` on the `<lwc-shell>` element: `shell.title = 'Product Registration Form'`.

The framework handles container-level accessibility automatically:

- The iframe element receives the `title` attribute, giving screen readers clear context at the iframe boundary.
- Screen readers announce the iframe `title` when focus enters the first focusable field inside the iframe.
- Focus flows progressively: navigate through widget content with standard keyboard controls (Tab, Shift+Tab, arrow keys).

Your widget content is your responsibility — follow standard web accessibility practices for interactive elements, ARIA labels, and internal focus management.