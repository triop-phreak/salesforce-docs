---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: dc03444896bab1c33a79b1f8fc8a130f529592d2e8274b4379cc1f47c3f00f92
title: XML Lightning Web Component Sample
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/cms/cms/guides/cms-dev-content-sync-panel__sample-xml-file.md
canonical_url: https://developer.salesforce.com/docs/platform/cms/guide/cms-dev-content-sync-panel__sample-xml-file.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f23c8fd7bd6872e5c579dc04c74c9797ebe542d28d2fac1f38bf24191c11aa9f
products:
  - Salesforce CMS
---
# XML Lightning Web Component Sample

This sample shows the XML configuration of a Lightning web component for a content sync panel. Only Lightning web components that have the correct XML configuration can be added as tabs to Salesforce.

```xml
<?xml version="1.0" encoding="UTF-8" ?>
<LightningComponentBundle xmlns="http://soap.sforce.com/2006/04/metadata">
    <apiVersion>48.0</apiVersion>
    <description>Cms Control Panel</description>
    <isExposed>true</isExposed>
    <targets>
        <target>lightning__Tab</target>
    </targets>
    <masterLabel>Cms Control Panel</masterLabel>
</LightningComponentBundle>

```

**See Also**

- [_Lightning Web Components_: Component Configuration File](https://developer.salesforce.com/docs/component-library/documentation/en/lwc/lwc.create_components_meta_file)
- [_Lightning Web Components_: Configure Components for Custom Tabs](https://developer.salesforce.com/docs/component-library/documentation/en/lwc/lwc.use_config_custom_tab)
