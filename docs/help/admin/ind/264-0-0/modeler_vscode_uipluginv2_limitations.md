---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0d2af13f698bd7c6f6157421c703106fc60d6d894ab10412a7949c7d1c938aba
title: Limitations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/modeler_vscode_uipluginv2_limitations.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_uipluginv2_limitations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 96dacbffe6fadaa65467ad2831d549eacd44bcb2e3cbf0b7f023e70fae7f094e
description: Learn about the limitations of UIPluginV2.
products:
  - Consumer Goods
release: "264"
---
# Limitations

Learn about the limitations of UIPluginV2.

- The CSS styles of all elements in the UIPlugin are reset by library code. To make the UI consistent across platforms, you must provide an extensive CSS style for each HTML element used.
- UIPluginV2 doesn’t support nested UIPlugins. You can't reuse code among UIPlugins.
- Web calls made in UIPluginsV2 are limited to the allowed domains in the app. It isn’t possible to make calls to an arbitrary endpoint.
- The system doesn’t pass any existing styles from the app to the UIPluginV2. Styling is dependent on the project and user must define it according to their requirements.
- List bindings in UIPluginV2 can bind to maximum 105 list elements. If the binding path contains more than 105 elements, the system truncates it and logs a warning. Also, list bindings are read-only and you can’t update them.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_vscode_modeler-264-0-0-production-enus/7bcf275c-90ae-4fff-9721-1ca0d4da13ba/images/icon_note.png)
    
    Note In UIPluginV2, you can use the attribute listbindingName.meta.isTruncated.
- The standard application font Fira Sans isn’t available in UIPluginV2. Use CSS to define the fonts to use.