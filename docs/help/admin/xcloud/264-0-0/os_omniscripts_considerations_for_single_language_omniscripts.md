---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9e33bef14419f6bb9f11cbf51ba7a13e6125cbdbbab57dee27e2fe91b0329058
title: Considerations for Single-Language Omniscripts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_omniscripts_considerations_for_single_language_omniscripts.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_omniscripts_considerations_for_single_language_omniscripts.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0b6c81d0349f7b59cc315214d99d483d3493bc1fb67fe9bfafbccfc56dd988eb
description: Omnistudio provides translations for system labels, such as standard error messages. In your single-language Omniscripts, these translations automatically appear based on the user's locale. For example, if the user’s locale is set to Japanese, all system-generated error messages also appear in Japanese.
products:
  - Omnistudio
release: "264"
---
# Considerations for Single-Language Omniscripts

Omnistudio provides translations for system labels, such as standard error messages. In your single-language Omniscripts, these translations automatically appear based on the user's locale. For example, if the user’s locale is set to Japanese, all system-generated error messages also appear in Japanese.

In the Omnistudio managed package runtime, you can add translations for the system labels using custom labels. In the standard runtime, Omniscripts use autotranslated system labels. After migrating to the Omnistudio standard runtime, custom label translations set up in the managed package runtime are overridden by the autotranslated labels.

The autotranslated system labels don't affect multi-language Omniscripts. These Omniscripts continue to use the translations defined using custom labels.