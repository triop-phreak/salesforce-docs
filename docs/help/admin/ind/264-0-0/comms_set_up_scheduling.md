---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c6a72778f86e2c264080d285e2f4e3535f0e14094a90a683c657043ae55f763d
title: Set Up Scheduling
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_set_up_scheduling.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_set_up_scheduling.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b6cef11881bfb5f203629f2dded0fd569342d02d1f740a59adbc7208e73f2ed7
description: Use scheduling to view how recurring revenue for a given opportunity is spread across a certain number of contracted months.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Set Up Scheduling

Use scheduling to view how recurring revenue for a given opportunity is spread across a certain number of contracted months.

To enable scheduling:

1. From Setup, in the **Quick Find** box, enter Schedule.
2. Click **Product Schedules Settings**.

![The Schedule Setup page, with Quantity Schedules and Revenue Schedules enabled.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/salesforce_schedulesetup.jpg)

The number of contracted months drives the scheduling in a customizable forecasting environment. For example, if you have a 12-month contract for an opportunity, you get 12 columns on the schedule. If you have a 24-month contract you get 24 columns, and so on.

To see the schedule, on the Opportunity record detail page, expand the Products related list.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/images/icon_note.png)

Note

The Products related list is not exposed out of the box. You can add it to the Opportunity page layout. For more information, see [Page Layouts](https://help.salesforce.com/s/articleView?id=sf.customize_layout.htm&type=0&language=en_US&release=206.10) in the Salesforce Help.

Scheduling takes the one time total amount and spreads it over the chosen number of months. Scheduling applies to the technology the opportunity uses. However, it does not affect forecasting itself in the newer technology, but does affect it in the older technology.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/images/icon_note.png)

Note

Do not click the **Re-establish** button.

If certain charges go up or down some months, you can enter comments to reflect these variations by clicking the **Edit** button.

If you try to create a schedule for an opportunity that already has a schedule, you will get an error message stating: The opportunity already has schedule data.

It is possible to remove an existing schedule by clicking the **Remove existing schedule data** button.