---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7c63ec0ad10f7ca2cb4a2cbe57876c5014ed9229e7760457adcbca10401621fc
title: Support Knowledge Articles in Multiple Languages
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/knowledge_translation_overview.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.knowledge_translation_overview.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1c9366cd0f292fe585acf2172c285553e1e517ef026a86aa41d2afd307824641
description: Reach a wider audience by providing knowledge articles in any Salesforce-supported languages. Translate articles in-house or work with a localization vendor.
products:
  - Service Cloud
release: "264"
---
# Support Knowledge Articles in Multiple Languages

Reach a wider audience by providing knowledge articles in any Salesforce-supported languages. Translate articles in-house or work with a localization vendor.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Salesforce Classic and Lightning Experience. <a href="https://help.salesforce.com/s/articleView?id=service.service_editions_reference.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

Before you add languages to your knowledge base, decide for each language whether you want to translate articles directly in Salesforce or export articles to a translation vendor. Communicate your decision to the people involved in the translation process (authors, reviewers, translation managers, publishers). Different languages can use different translation methods. For example, you may want to export articles to a localization vendor for French translations, but assign articles to an internal Knowledge user for Spanish translations.

When adding a language to your knowledge base, keep in mind that it can't be deleted; however, you can hide a language by making it inactive. Deactivating a language means it no longer appears as a choice in the New Article dialog or the Submit for Translation dialog. Also, if articles are already published in the language, those articles are no longer visible to readers when the language is deactivated. To hide translated articles for a specific language, deselect Active next to the language on the Settings page.

- **[Support a Multilingual Knowledge Base](https://help.salesforce.com/s/articleView?id=service.knowledge_setup_multilingual.htm&release=264.0.0&type=5)**  
    Reach a global audience by offering your knowledge base in multiple languages.
- **[Export Articles for Translation](https://help.salesforce.com/s/articleView?id=service.knowledge_translation_export.htm&release=264.0.0&type=5)**  
    If your organization sends Salesforce Knowledge articles to a vendor for translation, use the Export Articles for Translation feature in Setup.
- **[Import Translated Articles](https://help.salesforce.com/s/articleView?id=service.knowledge_translation_import.htm&release=264.0.0&type=5)**  
    If your organization sends Salesforce Knowledge articles to a vendor for translation, use the Import Article Translations feature in Setup. You can only import articles that have been exported from the same Salesforce organization. For example, you can't export articles from your test or sandbox organization and import them into your production organization.
- **[Set Up Primary Article and Translation Side-By-Side View](https://help.salesforce.com/s/articleView?id=service.knowledge_primary_translation_comparison_view.htm&release=264.0.0&type=5)**  
    Look at a translated article and do a side-by-side comparison with the primary language version of the article. Admins can add a primary article component to the page layout so authors can view the primary language version beside the translated article.

#### See Also

- [Salesforce Knowledge Help and Resources](https://help.salesforce.com/s/articleView?id=service.knowledge_map.htm&release=264.0.0&type=5 "Find the information you need about Salesforce Knowledge. Explore help documentation, developer documentation, and Trailhead modules.")
- [Salesforce Knowledge Guide (Classic)](https://resources.docs.salesforce.com/latest/latest/en-us/sfdc/pdf/salesforce_knowledge_implementation_guide.pdf)
- [Supported Languages](https://help.salesforce.com/s/articleView?id=xcloud.faq_getstart_what_languages_does.htm&type=5&language=en_US)