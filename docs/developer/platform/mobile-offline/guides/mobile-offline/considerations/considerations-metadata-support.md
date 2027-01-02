---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4ecfd262aa81408d5954415932ce8068cd727f91e7ef47b741b1b8feaaddcdf0
title: Metadata and Custom Metadata Types Support
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/mobile-offline/guides/mobile-offline/considerations/considerations-metadata-support.md
canonical_url: https://developer.salesforce.com/docs/platform/mobile-offline/guide/considerations-metadata-support.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a5e25f4ff87bc1cb1eec534e860c6fd23d71411f93a2e89c33d33cbefcada22b
products:
  - Mobile App
---

# Metadata and Custom Metadata Types Support

LWC Offline uses the UI-API to access standard metadata.

Metadata for entities, layouts and other customizations, and Lightning web components is automatically primed or loaded when used, and is cached for offline use. However, the UI-API doesn’t support loading custom metadata types. As a consequence, custom metadata isn’t primed or cached automatically. This affects features that use custom metadata, such as Flows.

If you must retrieve custom metadata, you can do that using Apex requests. If your Apex request methods are cacheable, the custom metadata you access is available while offline. See [Use Apex While Mobile and Offline](https://developer.salesforce.com/docs/platform/mobile-offline/apex/apex.md).

**See Also**

- [_User Interface API Developer Guide_](https://developer.salesforce.com/docs/atlas.en-us.uiapi.meta/uiapi/)
