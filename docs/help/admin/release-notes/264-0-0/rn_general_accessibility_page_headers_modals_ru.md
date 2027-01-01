---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6aca26543adf85cc7584767e5fbbf1f432cb9efbfd80c93439e6dbf40705c976
title: Enable Accessibility Enhancements for Page Headers and Modal Windows When Zoom Is Greater Than 200% (Release Update)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_general_accessibility_page_headers_modals_ru.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_general_accessibility_page_headers_modals_ru.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: da6474b670c44735f8d7ea83718efcb0fb72e20390ab89b7596b576941f6c118
description: To help meet Web Content Accessibility Guidelines (WCAG) 2.2 for Resize and Reflow, enable Lightning Experience to adapt the behavior of page headers and modal windows when viewed at high magnification. This is the beginning of our effort to comply with WCAG 2.2 Resize and Reflow guidelines. Expect accessibility enhancements to other UI elements in future release updates. This update was first available in Summer ’25 and was scheduled to be enforced in Summer ’26, but we postponed the enforcement date to Winter ’27.
products:
  - Cross Cloud
release: "264"
---
# Enable Accessibility Enhancements for Page Headers and Modal Windows When Zoom Is Greater Than 200% (Release Update)

To help meet Web Content Accessibility Guidelines (WCAG) 2.2 for Resize and Reflow, enable Lightning Experience to adapt the behavior of page headers and modal windows when viewed at high magnification. This is the beginning of our effort to comply with WCAG 2.2 Resize and Reflow guidelines. Expect accessibility enhancements to other UI elements in future release updates. This update was first available in Summer ’25 and was scheduled to be enforced in Summer ’26, but we postponed the enforcement date to Winter ’27.

**Where:** This change applies to Lightning Experience in all editions.

**When:** Salesforce enforces this update in Winter ’27. To get the major release upgrade date for your instance, go to [Trust Status](https://status.salesforce.com/), search for your instance, and click the **Maintenance** tab.

**Why:** With this update, content is visible for users who view Salesforce via a browser at 200% magnification or greater.

Without this update, you can have trouble seeing the content on a page when you zoom in over 200%. The page headers can block content as you scroll. In modal windows, buttons and other content can display outside the viewport, requiring horizontal scrolling, which can make modal windows unusable.

These changes help you support users who want to zoom 300% to 400%.

The page header scrolls with the page and doesn’t block the content.

![Page header at 400% magnification.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-264-0-0-production-enus/955932c5-3443-48ff-aa3e-90e2abd18fac/salesforce_release_notes/images/rn_reflow_header.png)

In modal windows, buttons and content display within the viewport and the window is fully functional.

![Modal window at 400% magnification.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-264-0-0-production-enus/955932c5-3443-48ff-aa3e-90e2abd18fac/salesforce_release_notes/images/rn_reflow_modal.png)

**How:** To review this update, from Setup, in the Quick Find box, enter Release Updates, and then select **Release Updates**. For Enable Accessibility Enhancements for Page Headers and Modal Windows When Zoom Is Greater Than 200%, follow the testing and activation steps.