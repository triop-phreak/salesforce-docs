---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 18d68b55b1b5f6bb0722d2b557496e21931a45a3fa482faf862f30ae1edd2af2
title: setOnUrlActionListener
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud-mobilepush/engagement_sdk/references/cordova/setOnUrlActionListener.md
canonical_url: https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/references/engagement-mobile-sdk-reference/setOnUrlActionListener.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8e1149098dd1e7994bace0591195934af535fab9c35fb52d91363c40a2fd38c5
products:
  - Marketing Cloud Engagement
---
# setOnUrlActionListener

Sets a listener for URL actions.

**note:** This method is available in MobilePush SDK version 6.3.0 and later.

## Syntax

`MCCordovaPlugin.setOnUrlActionListener(urlActionListener)`

## Kind

Static method of `MCCordovaPlugin`.

## Parameters

| Parameter                 | Type                                | Description |
| ------------------------- | ----------------------------------- | ----------- |
| `urlActionListener`       | `function`                          |             |
| `urlActionListener.event` | `MCCordovaPlugin~urlActionCallback` |             |
