---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 993f034ffefbfafaf32a4aa96d0d0ecea42fe2760318a775cf860e679743baa0
title: Enable ICU Locale Formats (Release Update)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_globalization_enable_icu_locale.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_globalization_enable_icu_locale.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b6ffaeeb556be202390a3f9ab34d6dcd02b22ca11df820f48abc44d3315c23dc
description: With this update, the International Components for Unicode (ICU) locale formats replace Oracle’s Java Development Kit (JDK) locale formats in Salesforce. Locales control the format for dates, times, currencies, addresses, names, numeric values, and the start day of the week. ICU sets the international standard for these formats. The ICU locale formats provide a consistent experience across the platform and improve integration with ICU-compliant applications across the globe. This update was first made available in Winter ’20. Orgs that haven’t already switched to ICU locale formats are encouraged to manually update.
products:
  - Cross Cloud
release: "262"
---
# Enable ICU Locale Formats (Release Update)

With this update, the International Components for Unicode (ICU) locale formats replace Oracle’s Java Development Kit (JDK) locale formats in Salesforce. Locales control the format for dates, times, currencies, addresses, names, numeric values, and the start day of the week. ICU sets the international standard for these formats. The ICU locale formats provide a consistent experience across the platform and improve integration with ICU-compliant applications across the globe. This update was first made available in Winter ’20. Orgs that haven’t already switched to ICU locale formats are encouraged to manually update.

**Where:** This change applies to Lightning Experience, Salesforce Classic, and the Salesforce mobile app in Group, Essentials, Starter Suite, Pro Suite, Professional, Enterprise, Performance, Unlimited, and Developer editions.

**When:** To get the major release upgrade date for your instance, go to [Trust Status](https://status.salesforce.com/), search for your instance, and then click the maintenance tab.

**Who:** You can enable this update for all orgs. To use the ICU locale formats in your customizations, all Apex classes, Apex triggers, and Visualforce pages must use API version 45.0 or later.

**How:** To manually enable this update, from Setup, in the Quick Find box, enter Release Updates, and then select **Release Updates**. To Enable ICU Locale Formats, follow the testing and activation steps.

The English (Canada) locale (en\_CA) requires separate activation. From Setup, in the Quick Find box, enter User Interface, and select **User Interface**. Then select **Enable ICU formats for en\_CA**, and save your changes.

To confirm whether your org is using ICU or JDK locale formats, from Setup, enter Company Information in the Quick Find box. On the Company Information page, locate the Locale Formats field.

The enablement of this release update is not enforced in Spring '26. If your org is already using ICU locale formats, those locale formats remain enabled. For any org still using JDK, we recommend that they use the release update to manually enable ICU locale formats.

#### See Also

- [_Salesforce Help_: Enable the ICU Locale Formats](https://help.salesforce.com/s/articleView?id=xcloud.icu_migration_enable.htm&type=5&language=en_US)