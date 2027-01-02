---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8bd71473870bc89f4b808a36a923a529279e26038261f40c9e921b380117d574
title: Salesforce Objects Support in LWC
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/reference/reference-objects-lwc.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/reference-objects-lwc.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1d6e5c2f9ed79123a8c5f6e2faeda773c03879ecf9b54c628d0aa0823f8801c3
products:
  - Salesforce Platform
---
# Salesforce Objects Support in LWC

Lightning web components can access Salesforce data and metadata from all custom objects and from all the [standard objects](https://developer.salesforce.com/docs/atlas.en-us.uiapi.meta/uiapi/ui_api_get_started_supported_objects.htm) that User Interface API (UI API) supports.

However, not all Salesforce standard objects support **all** features of LWC or the Salesforce Platform. Some objects that are supported by UI API nevertheless have some limitations you'll need to work around. And some standard objects appear simple when you work with them in Salesforce, but have complex, multi-object implementations. You'll need to understand those objects and their relationships before working with them in LWC.

If you're having difficulty working with a standard object, check the following references to verify whether or not it's fully supported from LWC.

**See Also**

- [`ui*API` Supported Objects](https://developer.salesforce.com/docs/platform/lwc/guide/reference-supported-objects.md)
- [Standard Objects Support for Record Home Pages](https://developer.salesforce.com/docs/platform/lwc/guide/reference-objects-lwc-record-home.md)
- [Standard Objects That Support List View Multiple-Column Sort](https://developer.salesforce.com/docs/platform/lwc/guide/reference-objects-lwc-multi-column-sort.md)
- [Standard Objects That Don't Support Related List Multiple-Column Sort](https://developer.salesforce.com/docs/platform/lwc/guide/reference-objects-lwc-related-lists-sort.md)
- [Object Reference for the Salesforce Platform](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/)
