---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 33852f8814f4f6c129ec6de10571ec95aeb2b2fdbb6a91d5ca658d861b4b9efa
title: Metadata Translation
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/workbench_metadata_translation.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.workbench_metadata_translation.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 06ca36efbbc425b438791fe9c7997ff89254c424ba0f65636502b5c649f82a68
description: When you enable multiple languages in your Salesforce org, Salesforce translates some labels for you, based on the language type. For labels without a default translation, you can localize your apps and custom functionality for any Salesforce supported language through metadata translation.
products:
  - Salesforce Platform
  - Security
release: "264"
---
# Metadata Translation

When you enable multiple languages in your Salesforce org, Salesforce translates some labels for you, based on the language type. For labels without a default translation, you can localize your apps and custom functionality for any Salesforce supported language through metadata translation.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

Salesforce-provided translations vary by language type.

 
| Language Type | Translations Provided by Salesforce |
| --- | --- |
| Fully supported languages | Metadata labels for all standard features, plus Help. |
| End-user languages | Metadata labels for all standard objects and pages, except admin pages and Setup. No translations for Help. |
| Platform-only languages | None |

In situations where Salesforce doesn’t provide default translations, metadata translation allows you to localize apps and custom functionality that you build in Salesforce. You can translate items such as custom labels, custom objects, and field names.

- **[Metadata Available for Translation](https://help.salesforce.com/s/articleView?id=platform.translatable_customizations.htm&release=264.0.0&type=5)**  
    You can translate metadata labels only for certain Salesforce Setup components.
- **[Flow Components for Metadata Translation](https://help.salesforce.com/s/articleView?id=platform.workbench_flow_components.htm&release=264.0.0&type=5)**  
    Flow components are the parts of a flow you can translate.

#### See Also

- [Supported Languages](https://help.salesforce.com/s/articleView?id=xcloud.faq_getstart_what_languages_does.htm&type=5&language=en_US)
- [Translation Workbench](https://help.salesforce.com/s/articleView?id=platform.workbench.htm&release=264.0.0&type=5 "Use Translation Workbench to maintain translated values for metadata and data labels in your Salesforce org. Specify languages for translation and assign translators for each language. Manage translated values for any Salesforce supported language. Translators can maintain translations directly through the workbench, or you can export translation files for bulk translation imports.")