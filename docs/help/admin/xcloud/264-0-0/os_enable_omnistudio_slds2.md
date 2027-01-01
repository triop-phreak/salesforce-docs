---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7da52f3292ace474f3ebf7baac6ae48ba6efc58e2b5f6126795bffb776ff5ab6
title: Enable the Omnistudio SLDS 2 Theme
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_enable_omnistudio_slds2.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_enable_omnistudio_slds2.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 76022cbb08cac3f0a6784cf48c3f52cee80b2dc478a1c544f9d2f28d0f535853
description: Enable the Omnistudio SLDS 2 theme in your Omnistudio org when you're on standard runtime.
products:
  - Omnistudio
release: "264"
---
# Enable the Omnistudio SLDS 2 Theme

Enable the Omnistudio SLDS 2 theme in your Omnistudio org when you're on standard runtime.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_installation-264-0-0-production-enus/d5f1c58e-edc7-42c5-ab1f-5bf8b21f356e/images/icon_note.png)

Note

When the Omnistudio SLDS 2 setting is enabled, either alone or in combination with the org-level SLDS 2 (Cosmos) theme, you may encounter display or behavior issues with Select, Lookup, and Typeahead elements under these conditions:

- These elements are used as the last component in an Omniscript.
- The same Omniscript is embedded inside a Flexcard and launched as a flyout.
- These elements are used as the last components in an Edit Block for a modal.

- If you’re on the standard runtime, and building new Omnistudio components that adhere to the standard SLDS theme:
    1. From Setup, in the Quick Find box, find, and select **Omnistudio Settings**.
    2. Turn on Omnistudio SLDS 2.
- If you're on the standard runtime, and want to take advantage of the standard SLDS 2 theme for your Omnistudio components:
    1. Activate the SLDS 2 theme in your Salesforce org:
        1. From Setup, in the Quick Find box, find, and select **Themes and Branding**.
        2. Verify that the SLDS 2 theme setting is activated. If not, activate it.
    2. Turn on the SLDS 2 theme in the same org:
        1. From Setup, in the Quick Find box, find, and select **Omnistudio Settings**.
        2. Turn on Omnistudio SLDS 2.