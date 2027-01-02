---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: fc895c3765fb65ff3071a2c279440eb842882d30edba6cf7518a7e4bee172657
title: Using the Mobile Sync Plugin
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/mobile-sdk/mobile-sdk/guides/entity-framework-using-mobilesync-plugin.md
canonical_url: https://developer.salesforce.com/docs/platform/mobile-sdk/guide/entity-framework-using-mobilesync-plugin.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4b5f214282ec2a53a995aab03f8c06894ab6a5d71df57b1fc6491796ee4e1c7f
products:
  - Mobile App
---
# Using the Mobile Sync Plugin

Beginning with Mobile SDK 3.0, the Mobile Sync plug-in provides JavaScript access to the native Mobile Sync library’s “sync up” and “sync down” functionality. As a result, performance-intensive operations—network negotiations, parsing, SmartStore management—run on native threads that do not affect web view operations.

Adding the Mobile Sync plug-in to your hybrid project is a function of the Mobile SDK npm scripts:

- For forceios version 3.0 or later, the plug-in is automatically included.
- For forcedroid version 3.0 or later, answer “yes” when asked if you want to use SmartStore.

If you’re adding the Mobile Sync plug-in to an existing hybrid app, it’s best to re-create the app using the latest version of forcedroid or forceios. When the new app is ready, copy your custom HTML, CSS, and JavaScript files from your old project into the new project.
