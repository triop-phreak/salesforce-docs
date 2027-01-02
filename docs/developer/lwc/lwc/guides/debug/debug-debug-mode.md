---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 15e022b6d38b6413af19b50a1baf15bd4c9429816dd972428a372c20a7e9745e
title: Debug Mode
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/debug/debug-debug-mode.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/debug-debug-mode.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0356dee750962346c4d90b06b9e52aaa6e3e119d52f20e2843a33a768475b2bd
products:
  - Salesforce Platform
---
# Debug Mode

In debug mode, JavaScript code is easier to read and debug. The JavaScript source you see in DevTools looks similar to your uncompiled source code. Debug mode also adds more detailed output for some warnings and errors.

Component code is compiled in both production mode and debug mode. In debug mode, the compiled JavaScript code isn’t optimized or minified. The LWC compiler can generate information that enables more advanced debugging features.

After your user account is [enabled for debug mode](https://developer.salesforce.com/docs/platform/lwc/debug/debug-mode-enable.md), you see these changes.

- A banner appears at the top to remind you that debug mode is on and that it slows things down.
- An [Experienced Page Time (EPT)](https://help.salesforce.com/s/articleView?id=xcloud.technical_requirements_ept.htm&type=5) metric appears in the page header. It’s presented in green, orange, or red to indicate the health of the page’s load time.
- A storage metric in the page header shows kilobytes of data stored by the page to indicate memory usage and caching. The metric is similarly color-coded with green, orange, or red.

![Page header with EPT and kilobyte metrics](https://developer.salesforce.com/media/debug_enabled_ept.png)

The same lwc-recipes sample code we looked at in production mode with pretty print looks less cryptic when unminified with debug mode enabled. It’s more readable and shows names of functions and variables.

![Source unminified in debug mode](https://developer.salesforce.com/media/debug_source_debug_mode.png)

**See Also**

- [Enable Debug Mode in Salesforce](https://developer.salesforce.com/docs/platform/lwc/guide/debug-mode-enable.md)
- [HTTP Caching for Custom Components](https://developer.salesforce.com/docs/platform/lwc/guide/debug-http-caching.md)
