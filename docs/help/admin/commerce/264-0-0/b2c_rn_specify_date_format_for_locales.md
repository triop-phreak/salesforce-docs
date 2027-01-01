---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fca83e02b2322e6e3c8e0a30473d8bf53b86a1cb11f9e8ed5b46ca22f43bcbb5
title: Specify a Date Format for Locales
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/b2c_rn_specify_date_format_for_locales.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.b2c_rn_specify_date_format_for_locales.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e768ccc15f325a8aec493291be909bc2cd75fb25035edff2a2975ef4fd2d91d0
description: You can now modify the date settings format in Business Manager so that the script API method dw.util.Calendar.getFirstDayOfWeek() returns the first day of the week in the date format used by your site locale. Previously, you couldn’t modify the date format to match the local or regional context.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Specify a Date Format for Locales

You can now modify the date settings format in Business Manager so that the script API method `dw.util.Calendar.getFirstDayOfWeek()` returns the first day of the week in the date format used by your site locale. Previously, you couldn’t modify the date format to match the local or regional context.

**How:** You configure the date setting format in **Business Manager** | **Administration** | **Global Preferences** | **Locales**. For your locale, select the Regional Settings and modify the Date Settings. The date setting format affects Business Manager related Date Picker interfaces. The setting also sets the date format of the returned date value for the Script API method `dw.util.Calendar.getFirstDayOfWeek()`.

#### See Also

- [Configure Site Locales for B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_configuring_site_locales.htm&language=en_US)