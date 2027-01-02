---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0926836d03422346f82a19feebe2cd7e362fdd0514dfe75f88a2100cae36ee43
title: Configure Your Component for Different Form Factors
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/use/use-config-form-factors.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/use-config-form-factors.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e847a5a20ec7e44bde27d150dfbf294f5fd39fb4566bfca17752fdb5abec53c6
products:
  - Salesforce Platform
---
# Configure Your Component for Different Form Factors

Configure a component to display on a Lightning app page when the page is rendered in desktop format (`Large`), phone format (`Small`), or both.

In the `<targetConfigs>` section of the component’s configuration file, use the `<supportedFormFactors>` tag set to declare which form factors the component supports for a page type.

If you don’t define `<supportedFormFactors>`, the component supports the form factors that the page type supports. However, we recommend defining `<supportedFormFactors>` for each page type.

App and record pages support the `Large` and `Small` form factors. Home pages support only the `Large` form factor.

Components on app and record pages can render on both phone and desktop because those pages support both phone and desktop. Components on Home pages can render only on desktop because Home pages support only desktop.

This sample component is supported on three page types: app, record, and Home. On app pages, it’s configured to render only on devices with a `Small` form factor. When a user views an app page on a device with a `Large` form factor, the component doesn’t render.

```xml
<?xml version="1.0" encoding="UTF-8"?>
<LightningComponentBundle xmlns="http://soap.sforce.com/2006/04/metadata">
    <apiVersion>42.0</apiVersion>
    <isExposed>true</isExposed>
    <masterLabel>Best Component Ever</masterLabel>
    <description>This is a demo component.</description>
    <targets>
        <target>lightning__RecordPage</target>
        <target>lightning__AppPage</target>
        <target>lightning__HomePage</target>
    </targets>
    <targetConfigs>
        <targetConfig targets="lightning__AppPage">
            <property name="prop2" type="Boolean" />
            <supportedFormFactors>
                <supportedFormFactor type="Small" />
            </supportedFormFactors>
        </targetConfig>
        <targetConfig targets="lightning__RecordPage">
            <property name="prop1" type="String" />
            <supportedFormFactors>
                <supportedFormFactor type="Large" />
            </supportedFormFactors>
        </targetConfig>
        <targetConfig targets="lightning__HomePage">
            <property name="prop3" type="Integer" />
            <supportedFormFactors>
                <supportedFormFactor type="Large" />
            </supportedFormFactors>
        </targetConfig>
    </targetConfigs>
</LightningComponentBundle>

```

**note:** Once a component is in use on a Lightning page, you can only increase the supported form factors for the component, not decrease them.

**See Also**

- [XML Configuration File Elements](https://developer.salesforce.com/docs/platform/lwc/reference/reference-configuration-tags.md)
- [Access Client Form Factor](https://developer.salesforce.com/docs/platform/lwc/create/create-client-form-factor.md)
