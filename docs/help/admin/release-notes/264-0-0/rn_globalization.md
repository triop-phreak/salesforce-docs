---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3ad9259700844101f1798be62f9dfdf9da8b2c27f84f4d8729e30d538edc19f7
title: Globalization
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_globalization.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_globalization.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 21e6d10a68f93c3f4e53b1bc89000d2fe2b8f7df5824bec6dee15183630dfbdc
description: Update label translations for 12 languages to improve accuracy. Adopt ICU locale formats to standardize date, time, and currency formatting.
products:
  - Cross Cloud
release: "264"
---
# Globalization

Update label translations for 12 languages to improve accuracy. Adopt ICU locale formats to standardize date, time, and currency formatting.

- **[Review Updated Label Translations](https://help.salesforce.com/s/articleView?id=release-notes.rn_globalization_review_label_translations.htm&release=264.0.0&type=5)**  
    To improve accuracy and your users’ experience, we updated the translations for some standard object, tab, and field names for these languages: Arabic, Basque, Bulgarian, Catalan, Chinese (Simplified), Chinese (Traditional), Croatian, Czech, Danish, Dutch, Finnish, French, German, Greek, Hebrew, Hungarian, Indonesian, Italian, Japanese, Korean, Norwegian, Polish, Portuguese (Brazil), Portuguese (European), Romanian, Russian, Slovak, Slovenian, Spanish, Spanish (Mexico), Swedish, Thai, Turkish, Ukrainian, and Vietnamese.
- **[User Interface Language Translations to Catalan and Basque Are Generally Available](https://help.salesforce.com/s/articleView?id=release-notes.rn_globalization_ui_lang_ga.htm&release=264.0.0&type=5)**  
    Improve the experience of Catalan and Basque speakers with user interface language support for Service Cloud and Agentforce Public Sector. Catalan and Basque UI text falls back to Spanish when translations aren’t available.
- **[Enable ICU Locale Formats (Release Update)](https://help.salesforce.com/s/articleView?id=release-notes.rn_globalization_enable_icu_locale.htm&release=264.0.0&type=5)**  
    With this update, the International Components for Unicode (ICU) locale formats replace Oracle’s Java Development Kit (JDK) locale formats in Salesforce. Locales control the format for dates, times, currencies, addresses, names, numeric values, and the start day of the week. ICU sets the international standard for these formats. The ICU locale formats provide a consistent experience across the platform and improve integration with ICU-compliant applications across the globe. This update was first made available in Winter ’20. Orgs that haven’t already switched to ICU locale formats are encouraged to manually update.