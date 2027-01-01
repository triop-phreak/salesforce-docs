---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: abacb650080999b2e26ee7ec35df6f82c08ba5bf84c7f5b646f21a2426797f01
title: Considerations for Managing Translations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/workbench_best_practices.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.workbench_best_practices.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 72c600a5b4b2318612774fea69c059464c2b1012daae5a11a25db11eaa114cee
description: Keep these tips in mind when creating custom labels, working with translators, and maintaining translations.
products:
  - Salesforce Platform
  - Security
release: "264"
---
# Considerations for Managing Translations

Keep these tips in mind when creating custom labels, working with translators, and maintaining translations.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Metadata translation available in: Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Data translation available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Data translation applies to: B2B Commerce</td></tr></tbody></table>

- Salesforce assumes that all customizations are entered in the Salesforce org’s default language. We recommend that global administrators work together in the org’s default language.
- Salesforce recommends the XML Localization Interchange File Format (.xlf) for translation files.
- When creating a custom report type for translation into multiple languages via Translation Workbench, set your personal language to match your org’s default language. Setting a language ensures that translated words display in the correct language for translators.
- Advise users customizing reports or list views to use filter criteria values in their personal language. However, if they use the `starts with` or `contains`contains operators, advise them to choose the language of the filter criteria values they entered.
- If you installed a managed package that includes translations, those translated values appear to users regardless of whether the language is active on the Translation Language Settings Setup page. To override metadata translations delivered by a managed package for custom objects, see Override Translations in Second-Generation Managed Packages and Unlocked Packages.
- Let translators know which languages they’re responsible for translating.
- Notify all translators when you add new translated components to your org. For best results, have your translators check their translations frequently, and be sure to notify them when changes occur.
- Periodically review outdated translations by exporting your translations. To generate a list of all the translatable customizations and the associated Out of Date states, use the Outdated and Untranslated export type or Bilingual export type.
- If you have more than 25 navigation menu items open, use the scroll bar to find the navigation tools at the bottom of the window to navigate between pages.
- Translation Workbench lists can show up to 1,000 items. If a list exceeds this limit, an error occurs. This limit applies to custom objects that include a picklist field and to flows of a single flow type (including both active and inactive flows; deactivating flows does not reduce the count). To resolve the error, reduce the total number of items to 999 or fewer, or export, translate, and re-import the translation files.
- You can view up to 10,000 records in Translation Workbench. To view more than 10,000 records, use translation import and export.

#### See Also

- [Work with Translation Files](https://help.salesforce.com/s/articleView?id=platform.translation_file_description.htm&release=264.0.0&type=5 "Translate metadata labels or data translation text, or review existing translations, with XML Localization Interchange File Format (.xlf) or Salesforce Translation Format (.stf) files.")
- [Override Translations in Second-Generation Managed Packages and Unlocked Packages](https://help.salesforce.com/s/articleView?id=platform.entering_translated_terms_in_packages.htm&release=264.0.0&type=5 "You can override metadata translations for custom objects in namespaced unlocked packages and second-generation managed packages. For example, override the label on a custom field or workflow task.")