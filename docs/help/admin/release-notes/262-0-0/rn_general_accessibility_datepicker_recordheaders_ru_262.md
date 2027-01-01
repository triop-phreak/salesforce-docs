---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4fa45cd2636e5f6edca70bda23a15fefcda32844fc220210b9b25554a8d43884
title: Enable Accessibility Enhancements for Date Pickers, Popovers, Bottom Utility Bars, Record Headers (Release Update)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_general_accessibility_datepicker_recordheaders_ru_262.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_general_accessibility_datepicker_recordheaders_ru_262.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8e0fe32bf974820deebd12588f07692071593b4ef9398c3410b982e1766895fb
description: To help meet Web Content Accessibility Guidelines (WCAG) 2.2 for Resize and Reflow, enable Lightning Experience to adapt the behavior of date pickers, popovers, bottom utility bars, and record headers when viewed at high magnification. This release update is dependent on the Enable Accessibility Enhancements for Page Headers and Modal Windows When Zoom Is Greater Than 200% release update. Make sure to enable that update first. This update was first available in Winter ’26 and was scheduled to be enforced in Summer ’26, but we postponed the enforcement date to Winter ’27.
products:
  - Cross Cloud
release: "262"
---
# Enable Accessibility Enhancements for Date Pickers, Popovers, Bottom Utility Bars, Record Headers (Release Update)

To help meet Web Content Accessibility Guidelines (WCAG) 2.2 for Resize and Reflow, enable Lightning Experience to adapt the behavior of date pickers, popovers, bottom utility bars, and record headers when viewed at high magnification. This release update is dependent on the Enable Accessibility Enhancements for Page Headers and Modal Windows When Zoom Is Greater Than 200% release update. Make sure to enable that update first. This update was first available in Winter ’26 and was scheduled to be enforced in Summer ’26, but we postponed the enforcement date to Winter ’27.

**Where:** This change applies to Lightning Experience in all editions.

**When:** This update is postponed to Winter ’27. To get the major release upgrade date for your instance, go to [Trust Status](https://status.salesforce.com), search for your instance, and click the **Maintenance** tab.

**Why:** With this update, content displays correctly in date pickers, popovers, bottom utility bars, and record headers for users who view Salesforce via a browser at 200% magnification or greater.

Without this update, these parts of the Salesforce UI aren’t compliant with WCAG 2.2 guidelines for Resize and Reflow. Content potentially displays only partially.

These changes help you support users with visual impairments.

Date pickers are accessible and usable at 1280px page width and 400% magnification.

![Date picker at 400% magnification.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-262-0-0-production-enus/e945111b-3e0a-4011-accc-d5949363bfcc/salesforce_release_notes/images/rn_262_reflow_datepicker.png)

Popovers are accessible and usable at 1280px page width and 400% magnification.

![Related list view header at 400% magnification.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-262-0-0-production-enus/e945111b-3e0a-4011-accc-d5949363bfcc/salesforce_release_notes/images/rn_262_reflow_panel.png)

Record list view headers are accessible and usable at 1280px page width and 400% magnification.

![Related list view header at 400% magnification.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-262-0-0-production-enus/e945111b-3e0a-4011-accc-d5949363bfcc/salesforce_release_notes/images/rn_262_reflow_listviewheader2.png)

![List view header at 400% magnification.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-262-0-0-production-enus/e945111b-3e0a-4011-accc-d5949363bfcc/salesforce_release_notes/images/rn_262_reflow_listviewheader.png)

Bottom utility bars truncate button labels to fit within the height of the utility bar. The full text of a truncated button label appears in a tooltip if you hover a mouse over a button or place keyboard focus on it.

![Utiliy bars at 400% magnification.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-262-0-0-production-enus/e945111b-3e0a-4011-accc-d5949363bfcc/salesforce_release_notes/images/rn_262_reflow_utilitybar.png)

**How:** To review this update, from Setup, in the Quick Find box, enter Release Updates, and then select **Release Updates**. For Enable Accessibility Enhancements for Date Pickers, Popovers, Bottom Utility Bars, Record Headers, follow the testing and activation steps.