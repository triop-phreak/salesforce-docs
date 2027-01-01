---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3e8ae31a77d7a053877fc47ff73c788cf8f8911dc6b45996b0717c9a12c109c6
title: Generate Documents by Using User Locale Settings
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/sf_docgen_translation_overview.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.sf_docgen_translation_overview.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5a50f592cb739b41556d20205d6e42e564c098b73b40a521c4d42a5da8e7ce60
description: Generate documents that reflect a user’s language and regional settings. Translate token data for objects and fields that support translation. Apply locale-specific currency, date, and time formats based on the current user’s settings. Control translation at the document generation request level and refine behavior at the context definition level.
products:
  - Salesforce Document Generation
release: "264"
---
# Generate Documents by Using User Locale Settings

Generate documents that reflect a user’s language and regional settings. Translate token data for objects and fields that support translation. Apply locale-specific currency, date, and time formats based on the current user’s settings. Control translation at the document generation request level and refine behavior at the context definition level.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

## How Localization Works

Localization makes sure that generated documents show data in the language and format defined by the current user’s locale. Apply translation for supported token data and locale-specific formatting for currency, date, and time. Configure translations by using [Translation Workbench](https://help.salesforce.com/s/articleView?id=platform.workbench.htm&type=5&language=en_US). Document generation retrieves translated values at run time when localization is enabled.

Localization applies when you use Context Service as the token mapping type and control it by using the localization flag in the document generation request. If you don’t turn on localization, document generation uses the org’s default language and regional settings.

## Key Capabilities

- Translate supported token-based data such as product names.
- Apply localization across document generation scenarios by using a localization flag.
- Control localization behavior at the document level and refine translation at the field level.

## Considerations

- Configure translations by using Translation Workbench before enabling localization.
- Use Context Service as the token mapping type for localization.
- Use the Keep Localization setting to control translation at the field level and apply localization selectively.
- Apply default org settings when localization is turned off.
- Apply translation only to fields and metadata that support Translation Workbench.
- Select a font that supports the required languages for document rendering.
- Use language-specific templates if the font doesn’t support the language.
- Support translated text, locale-specific currency, and date and time formats through localization.
- Use the Keep Localization setting in the context definition to exclude translation for specific fields while retaining locale-based formatting, such as currency and date.

- **[Turn on Localization for Document Generation](https://help.salesforce.com/s/articleView?id=ind.sf_docgen_translation_enable.htm&release=264.0.0&type=5)**  
    Configure localization settings to generate documents with translated content and locale-specific formatting. Control localization at the document generation request level and refine behavior at the field level.