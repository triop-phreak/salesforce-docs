---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4a00d1a82c2931e68c0c1f140fea1cf537a149cb36a18add3309c7b4f4b1229b
title: Generate Documents in User Locale
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_sf_contracts_user_locale_settings.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_sf_contracts_user_locale_settings.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: af7a2768d9126ac4ee4534ff1dd0de7f5ab261ad727f022a5e816afe6ed146be
description: Generate documents that reflect user-specific language and regional settings, including translated text, locale-specific currency, and date and time formats. Control localization for document generation requests to apply consistent formatting across outputs. For more granular control, manage localization for context definitions to selectively apply translations or retain original values. Document rendering depends on the selected font, so select fonts that support the required languages or use language-specific templates when needed. If localization is turned off, document data follows the org’s default language and regional settings.
products:
  - Cross Cloud
release: "262"
---
# Generate Documents in User Locale

Generate documents that reflect user-specific language and regional settings, including translated text, locale-specific currency, and date and time formats. Control localization for document generation requests to apply consistent formatting across outputs. For more granular control, manage localization for context definitions to selectively apply translations or retain original values. Document rendering depends on the selected font, so select fonts that support the required languages or use language-specific templates when needed. If localization is turned off, document data follows the org’s default language and regional settings.

**Where:** This change applies to Lightning Experience in Enterprise, Performance, Unlimited, and Developer editions of Agentforce Revenue Management, formerly Revenue Cloud, with the Revenue Cloud Advanced or Salesforce Contracts license.

**Who:** To configure localization settings, you need the CLM Admin User permission set.

**How:** To apply localization in contract flows, set Localization Enabled to Yes in Contract Type Config.

- For direct document generation, select **Localization Enabled** on the Document Generation Process records.
- For Omniscript document generation, pass the IsLocalizationEnabled parameter value as true.
- To control localization for fields and apply translations selectively, use the Keep Localization option in context definitions.

#### See Also

- [_Salesforce Help_: Generate Documents by Using User Locale Settings](https://help.salesforce.com/s/articleView?id=ind.sf_docgen_translation_overview.htm&type=5&language=en_US)