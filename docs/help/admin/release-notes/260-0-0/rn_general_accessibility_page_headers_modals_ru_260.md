---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f1eec8be8913be92adcb1000b6239e5888a344f1d56d1eca240dd0e5d16eef15
title: Enable Accessibility Enhancements for Page Headers and Modal Windows When Zoom Is Greater Than 200% (Release Update)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/260-0-0/rn_general_accessibility_page_headers_modals_ru_260.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_general_accessibility_page_headers_modals_ru_260.htm&release=260&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d75108c1afd7407ef53438dd338cc7565d283df99f695c637bfb288d79fc9306
description: To help meet Web Content Accessibility Guidelines (WCAG) 2.2 for Resize and Reflow, enable Lightning Experience to adapt the behavior of page headers and modal windows when viewed at high magnification. This is the beginning of our effort to comply with WCAG 2.2 Resize and Reflow guidelines. Expect accessibility enhancements to other UI elements in future release updates.
products:
  - Cross Cloud Packages Solutions
release: "260"
---
# Enable Accessibility Enhancements for Page Headers and Modal Windows When Zoom Is Greater Than 200% (Release Update)

To help meet Web Content Accessibility Guidelines (WCAG) 2.2 for Resize and Reflow, enable Lightning Experience to adapt the behavior of page headers and modal windows when viewed at high magnification. This is the beginning of our effort to comply with WCAG 2.2 Resize and Reflow guidelines. Expect accessibility enhancements to other UI elements in future release updates.

**Where:** This change applies to Lightning Experience in all editions.

**When:** Salesforce enforces this update in Summer ’26. To get the major release upgrade date for your instance, go to [Trust Status](https://status.salesforce.com/), search for your instance, and click the **Maintenance** tab.

**Why:** With this update, content is visible for users who view Salesforce via a browser at 200% magnification or greater.

Without this update, you can have trouble seeing the content on a page when you zoom in over 200%. The page headers can block content as you scroll. In modal windows, buttons and other content can display outside the viewport, requiring horizontal scrolling, which can make modal windows unusable.

These changes help you support users who want to zoom 300% to 400%. The page header scrolls with the page and doesn’t block the content. In modal windows, buttons and content display within the viewport and the window is fully functional.

**How:** To review this update, from Setup, in the Quick Find box, enter Release Updates, and then select **Release Updates**. For Enable Accessibility Enhancements for Page Headers and Modal Windows When Zoom Is Greater Than 200%, follow the testing and activation steps.