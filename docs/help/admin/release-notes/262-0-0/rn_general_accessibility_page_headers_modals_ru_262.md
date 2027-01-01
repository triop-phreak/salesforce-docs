---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 14e0cbcde7cbb4171ff802af6c0a6a207fa346216c69f22b60adbc2676368014
title: Enable Accessibility Enhancements for Page Headers and Modal Windows When Zoom Is Greater Than 200% (Release Update)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_general_accessibility_page_headers_modals_ru_262.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_general_accessibility_page_headers_modals_ru_262.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: db3f16cbe8167faf5f8a08db1521f3542ebda85658fe3b4a4cbc7a4f23d3ad7d
description: To help meet Web Content Accessibility Guidelines (WCAG) 2.2 for Resize and Reflow, enable Lightning Experience to adapt the behavior of page headers and modal windows when viewed at high magnification. This is the beginning of our effort to comply with WCAG 2.2 Resize and Reflow guidelines. Expect accessibility enhancements to other UI elements in future release updates. This update was first available in Summer ’25 and was scheduled to be enforced in Summer ’26, but we postponed the enforcement date to Winter ’27.
products:
  - Cross Cloud
release: "262"
---
# Enable Accessibility Enhancements for Page Headers and Modal Windows When Zoom Is Greater Than 200% (Release Update)

To help meet Web Content Accessibility Guidelines (WCAG) 2.2 for Resize and Reflow, enable Lightning Experience to adapt the behavior of page headers and modal windows when viewed at high magnification. This is the beginning of our effort to comply with WCAG 2.2 Resize and Reflow guidelines. Expect accessibility enhancements to other UI elements in future release updates. This update was first available in Summer ’25 and was scheduled to be enforced in Summer ’26, but we postponed the enforcement date to Winter ’27.

**Where:** This change applies to Lightning Experience in all editions.

**When:** This update is postponed to Winter ’27. To get the major release upgrade date for your instance, go to [Trust Status](https://status.salesforce.com/), search for your instance, and click the **Maintenance** tab.

**Why:** With this update, content is visible for users who view Salesforce via a browser at 200% magnification or greater.

Without this update, you can have trouble seeing the content on a page when you zoom in over 200%. The page headers can block content as you scroll. In modal windows, buttons and other content can display outside the viewport, requiring horizontal scrolling, which can make modal windows unusable.

These changes help you support users who want to zoom 300% to 400%.

The page header scrolls with the page and doesn’t block the content.

![Page header at 400% magnification.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-262-0-0-production-enus/e945111b-3e0a-4011-accc-d5949363bfcc/salesforce_release_notes/images/rn_262_reflow_header.png)

In modal windows, buttons and content display within the viewport and the window is fully functional.

![Modal window at 400% magnification.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-262-0-0-production-enus/e945111b-3e0a-4011-accc-d5949363bfcc/salesforce_release_notes/images/rn_262_reflow_modal.png)

**How:** To review this update, from Setup, in the Quick Find box, enter Release Updates, and then select **Release Updates**. For Enable Accessibility Enhancements for Page Headers and Modal Windows When Zoom Is Greater Than 200%, follow the testing and activation steps.