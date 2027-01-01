---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8e2cc4f183cb7673176358487452005e2fe0a2866e5916dcdf0d06b10660da32
title: Launch a Multi-Language Omniscript
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_launch_a_multi_language_omniscript_21263.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_launch_a_multi_language_omniscript_21263.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 47923c2b6fbae66a120d6f868a110e362bee4e4b4e1bf297e27314e9c71c2f57
description: Set the language a multi-language Omniscript renders in by using a language code parameter in a URL.
products:
  - Omnistudio
release: "264"
---
# Launch a Multi-Language Omniscript

Set the language a multi-language Omniscript renders in by using a language code parameter in a URL.

1. From the Omniscript, click **How to launch?**.
2. Copy the URL you want to use to launch your Omniscript.
    
    For information on Omniscript URLs, see [How to Launch Omniscripts](https://help.salesforce.com/s/articleView?id=xcloud.os_how_to_launch_19862.htm&release=264.0.0&type=5 "Make an active Omniscript available for launch in one of three ways: as a standalone Lightning Web Component in a Lightning Web Page or as a URL.").
3. Determine which language code to use in Salesforce.
    
    See [Supported Languages](https://help.salesforce.com/articleView?id=faq_getstart_what_languages_does.htm&language=en_US).
4. Edit the URL to add the language parameter and set the parameter equal to the Salesforce language code.
    
    Example URL for a lightning URL in Omnistudio standard runtime:
    
    `https://exampleURL.force.com/AccountCommunity/s/AccountPage?c__target=c:docLWCTestEnglish&c__layout=lightning&**c__LanguageCode=es**`