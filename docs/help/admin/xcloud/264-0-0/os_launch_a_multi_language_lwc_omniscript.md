---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2f8d81bcf759a450ec582ba9035de33c6a0a02e57bebf5a7faf5cb5dbe41b4ca
title: Launch a Multi-Language LWC Omniscript (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_launch_a_multi_language_lwc_omniscript.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_launch_a_multi_language_lwc_omniscript.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1f7d046034813b308834c936881323ac080c5ad497f6950099813a51cd5688bc
description: For the managed package runtime, set the language a multi-language LWC Omniscript renders in by using a language code parameter in a URL.
products:
  - Omnistudio
release: "264"
---
# Launch a Multi-Language LWC Omniscript (Managed Package)

For the managed package runtime, set the language a multi-language LWC Omniscript renders in by using a language code parameter in a URL.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

LWC and Angular Omniscripts use different URL patterns to render multi-language Omniscripts.

Before You Begin

Define translations for custom labels and enable multi-language Omniscript.

1. From the Omniscript, click **How to launch activated script**. The HOW TO LAUNCH modal displays.
2. Copy the URL you want to use to launch your script.
3. Determine which language code to use in Salesforce. See [Supported Languages](https://help.salesforce.com/articleView?id=faq_getstart_what_languages_does.htm&language=en_US)
4. Edit the URL to add the c\_\_LanguageCode parameter and set the parameter equal to the Salesforce language code.
    
    ```
    https://exampleURL.force.com/AccountCommunity/s/AccountPage?c__target=c:docLWCTestEnglish&c__layout=lightning&c__LanguageCode=es
                   
    ```
    
    Resume saved Omniscripts in other languages by using a different language code parameter.