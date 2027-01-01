---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 16a59ab2d8977fc865767c0f9743d5a717d49dee4da084e84506bb2312b77871
title: Create an Omniscript
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_create_an_omniscript_8570.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_create_an_omniscript_8570.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 228804c94b2d36ea7bffb66543e3dc114aaa5080f999709a8327b548a95b9e35
description: Create an Omniscript to build a form in the Omniscript Designer.
products:
  - Omnistudio
release: "264"
---
# Create an Omniscript

Create an Omniscript to build a form in the Omniscript Designer.

1. From the App Launcher, find and select **Omniscripts**.
2. Click **New**.
3. Enter a **Name** for your Omniscript.
4. Enter a **Type**, **SubType**, and **Language**.
    
    The Type must start with a letter and contain only alphanumeric characters without spaces or underscores. Subtype must be an alphanumeric text and contain no spaces or underscores. The Type, SubType, and Language combine to create a unique identifier that becomes the name of a compiled Omniscript's Lightning web component. For example, an Omniscript where Type=account, SubType=Create, and Language=English generates an LWC named **accountCreateEnglish**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio-264-0-0-production-enus/19b02ae2-166b-432e-8941-f373914b4826/images/icon_note.png)
    
    Note
    
    The combined Type, SubType, and Language mustn't exceed 60 characters.
5. If needed, enter a **Description** for your Omniscript.
6. Click **Save**.

- **[Considerations for Single-Language Omniscripts](https://help.salesforce.com/s/articleView?id=xcloud.os_omniscripts_considerations_for_single_language_omniscripts.htm&release=264.0.0&type=5)**  
    Omnistudio provides translations for system labels, such as standard error messages. In your single-language Omniscripts, these translations automatically appear based on the user's locale. For example, if the user’s locale is set to Japanese, all system-generated error messages also appear in Japanese.
- **[Upgrade an Omniscript's Property Set](https://help.salesforce.com/s/articleView?id=xcloud.os_upgrade_an_omniscript_s_property_set_9033.htm&release=264.0.0&type=5)**  
    When using an existing Omniscript in the Omniscript Designer, create a new version of the Omniscript to update the Omniscript's property set. In an org with multiple developers, errors could appear in the designer when using the same Omniscript without a new version. Prevent or resolve this error by upgrading the Omniscript's property set.