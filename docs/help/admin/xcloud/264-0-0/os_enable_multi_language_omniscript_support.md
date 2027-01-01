---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 34f4c16c8e97a022e9cbb325104b1662503f27340c784810531ff78c0d5926d0
title: Enable Multi-Language Omniscript Support (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_enable_multi_language_omniscript_support.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_enable_multi_language_omniscript_support.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4a037f9b5dbd6883e180b9ac31a2bd5728659a0c4ad81de2c9dd62dde987cbbd
description: For the managed package runtime, enable multi-language Omniscript support by modifying the Vlocity Omniscript object in Salesforce's Setup.
products:
  - Omnistudio
release: "264"
---
# Enable Multi-Language Omniscript Support (Managed Package)

For the managed package runtime, enable multi-language Omniscript support by modifying the Vlocity Omniscript object in Salesforce's Setup.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

Before You Begin

View the steps necessary to create a multi-language Omniscript. See [Create Multi-Language Omniscripts (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_create_multi_language_omniscripts.htm&release=264.0.0&type=5 "For the managed package runtime, allow a single Omniscript to run in multiple languages using Salesforce custom labels.").

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/images/icon_note.png)

Note

Beginning with Vlocity Insurance and Health Summer '20, the LWC Omniscript Designer supports multi-language Omniscripts.

The language users see in Omniscript picklists depends on the language setting in **Language and Timezone** in Setup.

1. From Salesforce's **Setup**, under **Create**, choose **Objects**.
2. Click the **Vlocity Omniscript** object link. The custom object definition is displayed.
3. In the **Custom Fields and Relationships** section, edit the **Language** picklist, and add Multi-Language to the list of values. Click **Save**.
4. Exclusive to the LWC Omniscript Designer, in an Omniscript, click **Edit**, and set **Language** to Multi-Language.
5. Exclusive to the Classic Designer, in an Omniscript's Script Configuration section, set **Language** to **Multi-Language**.

What’s next: [Define Custom Label Translations in Multi-Language Omniscripts (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_define_custom_label_translations_in_multi_language_omniscripts.htm&release=264.0.0&type=5 "For the managed package runtime, define translations for custom labels in multi-language Omniscripts using the Omniscript's Edit Translations window. Build a simple example Omniscript with translated Text and Text Block elements.").