---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7d1d18fc0461f549793feb8ee2c7df4b78be427971a63878504a1927295c7f2f
title: Enable Accessibility Enhancements for To Do Lists and Lightning Dual Listboxes When Zoom Is Greater Than 200% (Release Update)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_general_accessibility_todo_listboxes_ru_262.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_general_accessibility_todo_listboxes_ru_262.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b5147a5ff4658825e70101f89f11f86b007b5d90ac90e88e6602fae4653713dc
description: To help meet Web Content Accessibility Guidelines (WCAG) 2.2 for Resize and Reflow, enable Lightning Experience to adapt the behavior of To Do lists and Lightning dual listboxes when viewed at high magnification. This is part of our effort to comply with WCAG 2.2 Resize and Reflow guidelines.
products:
  - Cross Cloud
release: "262"
---
# Enable Accessibility Enhancements for To Do Lists and Lightning Dual Listboxes When Zoom Is Greater Than 200% (Release Update)

To help meet Web Content Accessibility Guidelines (WCAG) 2.2 for Resize and Reflow, enable Lightning Experience to adapt the behavior of To Do lists and Lightning dual listboxes when viewed at high magnification. This is part of our effort to comply with WCAG 2.2 Resize and Reflow guidelines.

**Where:** This change applies to Lightning Experience in all editions.

**When:** Salesforce enforces this update in Spring ’27. To get the major release upgrade date for your instance, go to [Trust Status](https://status.salesforce.com/), search for your instance, and click the **Maintenance** tab.

**Why:** With this update, content displays correctly in To Do lists and Lighting dual listboxes for users who view Salesforce via a browser at 200% magnification or greater.

Without this update, these parts of the Salesforce UI aren’t compliant with WCAG 2.2 guidelines for Resize and Reflow. Content potentially displays only partially.

These changes help you support users with visual impairments.

- To Do list items are accessible and usable at 1366px page width and 400% magnification.
- Content in these UI elements isn’t clipped. Instead, it wraps to the next line.

**How:** To review this update, from Setup, in the Quick Find box, enter Release Updates, and then select **Release Updates**. For Enable Accessibility Enhancements for To Do Lists and Lightning Dual Listboxes When Zoom Is Greater Than 200%, follow the testing and activation steps.