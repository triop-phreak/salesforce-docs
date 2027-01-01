---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c69b0b5cc10b3f9792ffe2bc3fbfc0de6808818b45731c4a99edf21c83141ba5
title: Enable Multi-Language Omniscript Support
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_enable_multi_language_omniscript_support_20725.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_enable_multi_language_omniscript_support_20725.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1a5adb520abf50deb72ace3dc4ab20b1bd19a9dc9a843450f59138bf31d13e3e
description: Enable multi-language Omniscript support by modifying the Omni Process object in Salesforce Setup.
products:
  - Omnistudio
release: "264"
---
# Enable Multi-Language Omniscript Support

Enable multi-language Omniscript support by modifying the Omni Process object in Salesforce Setup.

1. From Salesforce Setup, select **Object Manager**.
2. Locate and click the **Omni Process** object.
    
    The custom object definition is displayed.
3. In the **Fields and Relationships** section, click to access **Language**.
4. If **Multi-Language** isn’t already in the **Language Picklist Values** related list, click **New** in the related list header.
5. Add Multi-Language to the text box.
6. Click **Save**.
7. In your Omniscript, click **Edit**, and set **Language** to Multi-Language.