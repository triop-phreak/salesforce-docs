---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 52f44e7e9c0ad935164723f509cb49275314cdac203ceb756fbeeb2571e39392
title: Enable Accessibility Enhancements for Date Pickers, Popovers, Bottom Utility Bars, Record Headers (Release Update)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/260-0-0/rn_general_accessibility_datepicker_recordheaders_ru_260.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_general_accessibility_datepicker_recordheaders_ru_260.htm&release=260&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ef69aa079a4a5261d632fde1f2e30465275f78bf928f4c9caa6de65292c4539d
description: To help meet Web Content Accessibility Guidelines (WCAG) 2.2 for Resize and Reflow, enable Lightning Experience to adapt the behavior of date pickers, popovers, bottom utility bars, and record headers when viewed at high magnification. This release update is dependent on the Enable Accessibility Enhancements for Page Headers and Modal Windows When Zoom Is Greater Than 200% release update. Make sure to enable that update first.
products:
  - Cross Cloud Packages Solutions
release: "260"
---
# Enable Accessibility Enhancements for Date Pickers, Popovers, Bottom Utility Bars, Record Headers (Release Update)

To help meet Web Content Accessibility Guidelines (WCAG) 2.2 for Resize and Reflow, enable Lightning Experience to adapt the behavior of date pickers, popovers, bottom utility bars, and record headers when viewed at high magnification. This release update is dependent on the Enable Accessibility Enhancements for Page Headers and Modal Windows When Zoom Is Greater Than 200% release update. Make sure to enable that update first.

**Where:** This change applies to Lightning Experience in all editions.

**When:** Salesforce enforces this update in Summer ’26. To get the major release upgrade date for your instance, go to [Trust Status](https://status.salesforce.com), search for your instance, and click the **Maintenance** tab.

**Why:** With this update, content displays correctly in date pickers, popovers, bottom utility bars, and record headers for users who view Salesforce via a browser at 200% magnification or greater.

Without this update, these parts of the Salesforce UI aren’t compliant with WCAG 2.2 guidelines for Resize and Reflow. Content potentially displays only partially.

These changes help you support users with visual impairments.

- Date pickers, popovers, and page headers are accessible and usable at 1280px page width and 400% magnification.
- Bottom utility bars truncate button labels to fit within the height of the utility bar.
- The full text of a truncated button label appears in a tooltip if you hover a mouse over a button or place keyboard focus on it.

**How:** To review this update, from Setup, in the Quick Find box, enter Release Updates, and then select **Release Updates**. For Enable Accessibility Enhancements for Date Pickers, Popovers, Bottom Utility Bars, Record Headers, follow the testing and activation steps.