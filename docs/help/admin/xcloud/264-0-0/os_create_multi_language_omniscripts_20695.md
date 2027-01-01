---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d73f947acb15ec6fb8982946243c1bbcb38a74b826de53c5c7422bfb6468eb5c
title: Create Multi-Language Omniscripts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_create_multi_language_omniscripts_20695.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_create_multi_language_omniscripts_20695.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f5365a4ce883c2f2e0fed793d14abd1f7cc218b01bd8366476c6e96fd07412bf
description: Enable a single Omniscript to run in multiple languages using custom labels.
products:
  - Omnistudio
release: "264"
---
# Create Multi-Language Omniscripts

Enable a single Omniscript to run in multiple languages using custom labels.

Before you begin, enable Translation Workbench. See [Enable or Disable Translation Workbench](https://help.salesforce.com/s/articleView?id=platform.customize_wbench.htm&type=5&language=en_US).

Note these considerations for multi-language Omniscripts:

- The language users see in Omniscript picklists depends on the language setting in Language and Timezone in Setup.
- Multi-language Omniscripts provide beta support for right-to-left languages. When using RTL languages, some styling may result in functional limitations.
- Due to a known Salesforce issue, multi-language Omniscripts don’t display correctly in Community Builder.

For single-language Omniscripts, Omnistudio provides autotranslated system labels, such as standard error messages. These translations automatically appear based on the user's locale.

- **[Enable Multi-Language Omniscript Support](https://help.salesforce.com/s/articleView?id=xcloud.os_enable_multi_language_omniscript_support_20725.htm&release=264.0.0&type=5)**  
    Enable multi-language Omniscript support by modifying the Omni Process object in Salesforce Setup.
- **[Define Custom Label Translations in Multi-Language Omniscripts](https://help.salesforce.com/s/articleView?id=xcloud.os_define_custom_label_translations_in_multi_language_omniscripts_20774.htm&release=264.0.0&type=5)**  
    Define translations in various languages for custom labels in multi-language Omniscripts. Create localized content so that users see the Omniscripts in the language based on their locale. Create custom labels in English first, followed by translations for other languages.
- **[Test a Multi-Language Omniscript](https://help.salesforce.com/s/articleView?id=xcloud.os_test_a_multi_language_omniscript_21224.htm&release=264.0.0&type=5)**  
    View custom translations using the Omniscript Designer preview.
- **[Launch a Multi-Language Omniscript](https://help.salesforce.com/s/articleView?id=xcloud.os_launch_a_multi_language_omniscript_21263.htm&release=264.0.0&type=5)**  
    Set the language a multi-language Omniscript renders in by using a language code parameter in a URL.