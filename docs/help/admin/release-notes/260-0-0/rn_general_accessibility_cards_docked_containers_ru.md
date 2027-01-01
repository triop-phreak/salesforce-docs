---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3b13e01283c6ad3f5927b2b7dba65ce08edcd25cad3a2927ee985f25a5e846dd
title: Enable Accessibility Enhancements for Cards, Docked Containers, Menu Lists, and Panels (Release Update)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/260-0-0/rn_general_accessibility_cards_docked_containers_ru.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_general_accessibility_cards_docked_containers_ru.htm&release=260&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 53a30dfdccaf591f6d820caf30b3388662e6e2c09e762a6d37cfb895788ce26c
description: To help meet Web Content Accessibility Guidelines (WCAG) 2.2 for Resize and Reflow, enable Lightning Experience to adapt the behavior of cards, docked containers, menu lists, and panels when viewed at high magnification. This release update is dependent on the Enable Accessibility Enhancements for Page Headers and Modal Windows When Zoom Is Greater Than 200% release update. Make sure to enable that update first.
products:
  - Cross Cloud Packages Solutions
release: "260"
---
# Enable Accessibility Enhancements for Cards, Docked Containers, Menu Lists, and Panels (Release Update)

To help meet Web Content Accessibility Guidelines (WCAG) 2.2 for Resize and Reflow, enable Lightning Experience to adapt the behavior of cards, docked containers, menu lists, and panels when viewed at high magnification. This release update is dependent on the Enable Accessibility Enhancements for Page Headers and Modal Windows When Zoom Is Greater Than 200% release update. Make sure to enable that update first.

**Where:** This change applies to Lightning Experience in all editions.

**When:** Salesforce enforces this update in Winter ’27. To get the major release upgrade date for your instance, go to [Trust Status](https://status.salesforce.com), search for your instance, and click the **Maintenance** tab.

**Why:** With this update, content displays correctly in cards, docked containers, menu lists, and panels for users who view Salesforce via a browser at 200% magnification or greater.

Without this update, these parts of the Salesforce UI aren’t compliant with WCAG 2.2 guidelines for Resize and Reflow. Content potentially displays only partially.

These changes help you support users with visual impairments.

- Cards, docked containers, menu lists, and panels are accessible and usable at 1280px page width and 400% magnification.
- The header content in these UI elements isn’t clipped. Instead, it wraps to the next line.

**How:** To review this update, from Setup, in the Quick Find box, enter Release Updates, and then select **Release Updates**. For Enable Accessibility Enhancements for Cards, Docked Containers, Menu Lists, and Panels, follow the testing and activation steps.