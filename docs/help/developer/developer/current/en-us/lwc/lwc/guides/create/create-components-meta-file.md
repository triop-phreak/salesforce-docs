---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8fadeb7978de792529340d8a2dbf7c3bdeceb307ab676e4c5504acf16f572c17
title: Component Configuration File
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/create/create-components-meta-file.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/create-components-meta-file.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a3d0afe43877def81fbf66a00970db76d58f7e14e4d3f791b72d4fa2145144e3
products:
  - Salesforce Platform
---
# Component Configuration File

Every component must have a configuration file. The configuration file defines the metadata values for the component, including supported targets and the design configuration for Lightning App Builder and Experience Builder.

The configuration file follows the naming convention `componentName.js-meta.xml`, such as `myComponent.js-meta.xml`.

Include the configuration file in your component’s project folder, and push it to your org along with the other component files.

Here’s the simplest configuration file.

```xml
<?xml version="1.0" encoding="UTF-8"?>
<LightningComponentBundle xmlns="http://soap.sforce.com/2006/04/metadata">
    <apiVersion>58.0</apiVersion>
    <isExposed>false</isExposed>
</LightningComponentBundle>
```

For the complete list of elements in the configuration file, see [XML Configuration File Elements](https://developer.salesforce.com/docs/platform/lwc/reference/reference-configuration-tags.md).

**tip:** If you don’t include a configuration file for your component, you get an error similar to the following when you push your changes.

```
Cannot find Lightning Component Bundle <component_name>
```

**See Also**

- [Configure a Component for Lightning App Builder](https://developer.salesforce.com/docs/platform/lwc/use/use-config-for-app-builder.md)
- [Configure a Component for Experience Builder](https://developer.salesforce.com/docs/platform/lwc/use/use-config-for-community-builder.md)
- [XML Configuration File Elements](https://developer.salesforce.com/docs/platform/lwc/reference/reference-configuration-tags.md)
